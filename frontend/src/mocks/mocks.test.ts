import { afterEach, describe, it, expect } from "vitest";
import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	FloraStatistics,
	Name,
	NameChildren,
	NameCurrency,
	NameSearchResponse,
	Paginated,
	SiteMetrics,
	Specimen,
	StatisticsYear,
	TaxonProfile,
} from "@/shared/types";
import { specimenRecords } from "./fixtures/specimens";
import { weedNotes } from "./fixtures/profiles";
import { setMockUser } from "./handlers";

const searchNames = (params: Record<string, string | number>) =>
	apiClient.get<NameSearchResponse>(ENDPOINTS.NAMES.SEARCH, { params });

describe("mock API", () => {
	afterEach(() => setMockUser(null));

	it("resolves a simple GET through MSW", async () => {
		const stats = await apiClient.get<FloraStatistics>(
			ENDPOINTS.STATISTICS.SUMMARY
		);
		expect(stats.total_names).toBeGreaterThan(0);
	});

	it("maps a 404 to an ApiError with the detail message", async () => {
		await expect(
			apiClient.get(ENDPOINTS.NAMES.DETAIL(9999999))
		).rejects.toMatchObject({ status: 404 });
	});

	describe("name search", () => {
		it("matches whole words, case-insensitively", async () => {
			const page = await searchNames({ q: "xanthorrhoea" });
			expect(page.count).toBe(9);
			expect(page.results.every((n) => n.name1 === "Xanthorrhoea")).toBe(true);
		});

		it("does not match part of a word without a wildcard", async () => {
			expect((await searchNames({ q: "Xanthorr" })).count).toBe(0);
			// The wildcard also reaches the family name, Xanthorrhoeaceae.
			expect((await searchNames({ q: "Xanthorr*" })).count).toBe(10);
		});

		it("requires every token to match", async () => {
			const both = await searchNames({ q: "Xanthorrhoea preissii" });
			expect(both.count).toBe(1);
			expect(both.results[0].name2).toBe("preissii");
			expect((await searchNames({ q: "Xanthorrhoea nosuchword" })).count).toBe(
				0
			);
		});

		it("finds a name by its id", async () => {
			const page = await searchNames({ q: "85" });
			expect(page.results.map((n) => n.id)).toContain(85);
		});

		it("filters by conservation code and supports the any wildcard", async () => {
			const priority = await searchNames({ conservation_code: "4" });
			expect(priority.count).toBeGreaterThan(0);
			expect(priority.results.every((n) => n.conservation_code === "P4")).toBe(
				true
			);
			const any = await searchNames({ conservation_code: "*" });
			expect(any.results.every((n) => n.conservation_code !== null)).toBe(true);
			expect(any.count).toBeGreaterThan(priority.count);
		});

		it("filters current and non-current names", async () => {
			const old = await searchNames({ is_current: "no" });
			expect(old.count).toBeGreaterThan(0);
			expect(old.results.every((n) => !n.is_current)).toBe(true);
		});

		it("filters by origin", async () => {
			const alien = await searchNames({ origin: "A" });
			expect(alien.count).toBeGreaterThan(0);
			expect(alien.results.every((n) => n.naturalised_status === "A")).toBe(
				true
			);
		});

		it("orders by family, genus and species", async () => {
			const page = await searchNames({ q: "Xanthorrhoea" });
			const species = page.results.map((n) => n.name2 ?? "");
			expect(species).toEqual([...species].sort());
		});

		it("paginates and reports the family above each result", async () => {
			const first = await searchNames({ is_current: "yes", page_size: 5 });
			expect(first.results).toHaveLength(5);
			expect(first.page).toBe(1);
			expect(first.count).toBeGreaterThan(5);
			expect(first.parents.length).toBeGreaterThan(0);
			const second = await searchNames({
				is_current: "yes",
				page_size: 5,
				page: 2,
			});
			expect(second.results[0].id).not.toBe(first.results[0].id);
		});

		it("rejects a page beyond the results with a 404", async () => {
			await expect(
				searchNames({ q: "Xanthorrhoea", page: 5 })
			).rejects.toMatchObject({ status: 404 });
		});
	});

	describe("family browsing", () => {
		it("lists every letter, as the full census has families for each", async () => {
			const letters = await apiClient.get<string[]>(
				ENDPOINTS.NAMES.FAMILY_LETTERS
			);
			expect(letters).toHaveLength(26);
			expect(letters[0]).toBe("A");
			expect(letters).toEqual([...letters].sort());
		});

		it("lists families for a letter", async () => {
			const families = await apiClient.get<Name[]>(ENDPOINTS.NAMES.FAMILIES, {
				params: { letter: "z" },
			});
			expect(families.map((f) => f.name1)).toEqual(["Zamiaceae"]);
		});

		it("rejects a non-letter with a 400", async () => {
			await expect(
				apiClient.get(ENDPOINTS.NAMES.FAMILIES, { params: { letter: "12" } })
			).rejects.toMatchObject({ status: 400 });
		});

		it("returns a name with its immediate children", async () => {
			const result = await apiClient.get<NameChildren>(
				ENDPOINTS.NAMES.CHILDREN(22735)
			);
			expect(result.name.name1).toBe("Zamiaceae");
			expect(result.children.map((c) => c.name1)).toEqual(["Macrozamia"]);
		});
	});

	describe("profiles and currency", () => {
		it("builds a profile with breadcrumbs", async () => {
			const profile = await apiClient.get<TaxonProfile>(
				ENDPOINTS.NAMES.PROFILE(85)
			);
			expect(profile.breadcrumbs.map((n) => n.name1)).toEqual([
				"Plantae",
				"Cycadophyta",
				"Cycadopsida",
				"Cycadales",
				"Zamiaceae",
				"Macrozamia",
			]);
			expect(profile.specimen_count).toBeGreaterThanOrEqual(15);
		});
		it("lists local government areas in a profile distribution", async () => {
			const profile = await apiClient.get<TaxonProfile>(
				ENDPOINTS.NAMES.PROFILE(85)
			);
			const lga = profile.distribution.filter((d) => d.layer_code === "LGA");
			expect(lga.map((d) => d.area_code)).toContain("ALBANY, CITY OF");
		});

		it("credits the scientific description and management note", async () => {
			const described = await apiClient.get<TaxonProfile>(
				ENDPOINTS.NAMES.PROFILE(85)
			);
			expect(described.description?.compiler).toBeTruthy();
			expect(described.description?.modified_on).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			const noted = await apiClient.get<TaxonProfile>(
				ENDPOINTS.NAMES.PROFILE(weedNotes[0].name_id)
			);
			expect(noted.weed_note_compiler).toBeTruthy();
			expect(noted.weed_note_modified_on).toBeTruthy();
			expect(described.weed_note_compiler).toBeNull();
		});
		it("returns cross-references for a name", async () => {
			const result = await apiClient.get<NameCurrency>(
				ENDPOINTS.NAMES.CURRENCY(85)
			);
			expect(result.name.id).toBe(85);
			expect(Array.isArray(result.cross_references)).toBe(true);
		});
	});

	describe("specimens and roles", () => {
		const target = specimenRecords.find(
			(s) => s.conservation_code !== null && s.latitude !== null
		);
		const search = () =>
			apiClient.get<Paginated<Specimen>>(ENDPOINTS.SPECIMENS.SEARCH, {
				params: { specimen_id: target?.id },
			});

		it("returns 401 to anonymous visitors", async () => {
			await expect(search()).rejects.toMatchObject({ status: 401 });
		});

		it("returns 403 to signed-in accounts without specimen access", async () => {
			setMockUser("bramley.wren");
			await expect(search()).rejects.toMatchObject({ status: 403 });
		});

		it("hides locality of conservation taxa from basic access", async () => {
			setMockUser("taplow.jed");
			const [specimen] = (await search()).results;
			expect(specimen.can_see_detailed_locality).toBe(false);
			expect(specimen.latitude).toBeNull();
			expect(specimen.locality).toBeNull();
			expect(specimen.near_named_place).toBe(target?.near_named_place);
		});

		it("shows full detail to full access", async () => {
			setMockUser("marlowe.ida");
			const [specimen] = (await search()).results;
			expect(specimen.can_see_detailed_locality).toBe(true);
			expect(specimen.latitude).toBe(target?.latitude);
		});

		it("rounds map points unless the viewer has full access", async () => {
			const nameId = String(target?.name_id);
			const points = () =>
				apiClient.get<{ lat: number; lng: number }[]>(
					ENDPOINTS.DISTRIBUTIONS.MAP_POLYGONS(nameId)
				);
			const rounded = await points();
			expect(rounded.map((p) => p.lat)).toContain(target?.latitude_obfuscated);
			setMockUser("marlowe.ida");
			const precise = await points();
			expect(precise.map((p) => p.lat)).toContain(target?.latitude);
		});
	});

	describe("statistics and admin", () => {
		it("returns the table for a published year", async () => {
			const years = await apiClient.get<number[]>(ENDPOINTS.STATISTICS.YEARS);
			expect(years).toContain(2025);
			const table = await apiClient.get<StatisticsYear>(
				ENDPOINTS.STATISTICS.BY_YEAR(2025)
			);
			expect(table.year).toBe(2025);
			expect(table.data[0].entries[0]).toHaveProperty("cid");
		});

		it("returns a detail error for an unpublished year", async () => {
			await expect(
				apiClient.get(ENDPOINTS.STATISTICS.BY_YEAR(1999))
			).rejects.toMatchObject({ status: 404 });
		});

		it("limits admin lists to managers and administrators", async () => {
			await expect(apiClient.get(ENDPOINTS.ADMIN.USERS)).rejects.toMatchObject({
				status: 401,
			});
			setMockUser("taplow.jed");
			await expect(apiClient.get(ENDPOINTS.ADMIN.USERS)).rejects.toMatchObject({
				status: 403,
			});
			setMockUser("quincey.otto");
			const users = await apiClient.get<Paginated<unknown>>(
				ENDPOINTS.ADMIN.USERS
			);
			expect(users.count).toBeGreaterThan(0);
		});

		it("lists only confirmed, unreviewed requests as pending", async () => {
			setMockUser("quincey.otto");
			const pending = await apiClient.get<Paginated<{ username: string }>>(
				ENDPOINTS.ADMIN.PENDING_REGISTRATIONS
			);
			const usernames = pending.results.map((u) => u.username);
			expect(usernames).toContain("fenwick.pia");
			expect(usernames).not.toContain("penrose.nell");
		});
	});
	describe("site metrics", () => {
		it("returns the specimen and census counts", async () => {
			const metrics = await apiClient.get<SiteMetrics>(ENDPOINTS.SITE.METRICS);
			expect(metrics).toEqual({ specimen_count: 868298, census_count: 28060 });
		});
	});
});
