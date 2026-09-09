import { describe, it, expect } from "vitest";
import { namesService } from "./names.service";

// Exercised against the shared MSW handlers wired in test setup.
describe("namesService", () => {
	it("returns a paged list from search", async () => {
		const page = await namesService.search({});
		expect(page.count).toBeGreaterThan(0);
		expect(Array.isArray(page.results)).toBe(true);
	});

	it("filters search by family", async () => {
		const page = await namesService.search({ family: "Proteaceae" });
		expect(page.count).toBeGreaterThan(0);
		expect(page.results.every((name) => name.family === "Proteaceae")).toBe(
			true
		);
	});

	it("matches a free-text term", async () => {
		const page = await namesService.search({ search: "Banksia" });
		expect(page.count).toBe(1);
		expect(page.results[0].genus).toBe("Banksia");
	});

	it("returns only current names from getCurrent", async () => {
		const page = await namesService.getCurrent();
		expect(page.count).toBeGreaterThan(0);
		expect(page.results.every((name) => name.is_current)).toBe(true);
	});

	it("fetches a single name by id", async () => {
		const name = await namesService.getById(1);
		expect(name.id).toBe(1);
		expect(name.genus).toBe("Acacia");
	});

	it("fetches an aggregated profile", async () => {
		const profile = await namesService.getProfile(1);
		expect(profile.name.id).toBe(1);
		expect(profile.description?.name_id).toBe(1);
		expect(profile.distribution.length).toBeGreaterThan(0);
		expect(profile.specimen_count).toBeGreaterThanOrEqual(0);
	});

	it("rejects an unknown id with a 404", async () => {
		await expect(namesService.getById(9999)).rejects.toMatchObject({
			status: 404,
		});
	});
});
