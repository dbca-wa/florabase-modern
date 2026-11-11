import { describe, it, expect } from "vitest";
import { names } from "@/mocks/fixtures/names";
import type { Description, Distribution, Name } from "@/shared/types";
import {
	briefDescription,
	conservationCodeLabel,
	distributionText,
	formatLgaName,
	hasBrief,
	profileBreadcrumb,
} from "./profile.utils";

const byId = (id: number): Name => {
	const name = names.find((n) => n.id === id);
	if (!name) throw new Error(`No fixture name ${id}`);
	return name;
};

const description = (overrides: Partial<Description>): Description => ({
	name_id: 1,
	perennation: null,
	life_form: null,
	comments: null,
	phenology_full: null,
	references: null,
	habit: null,
	habitat: null,
	height: null,
	flower_colour: null,
	phenology: null,
	soil_type: null,
	body: null,
	...overrides,
});

describe("conservationCodeLabel", () => {
	it("spells out listed codes", () => {
		expect(conservationCodeLabel("T")).toBe("Threatened");
		expect(conservationCodeLabel("P3")).toBe("Priority Three");
		expect(conservationCodeLabel("X")).toBe("Presumed Extinct");
	});

	it("falls back to not threatened", () => {
		expect(conservationCodeLabel(null)).toBe("Not threatened");
	});
});

describe("briefDescription", () => {
	it("joins the descriptive fields in the original order", () => {
		const text = briefDescription(
			description({
				habit: "Shrub,",
				height: "1 m high.",
				flower_colour: "Fl. white,",
				phenology: "Jan.",
				habitat: "Sand.",
			})
		);
		expect(text).toBe("Shrub, 1 m high. Fl. white, Jan. Sand.");
	});

	it("treats a missing or unavailable description as no brief", () => {
		expect(hasBrief(null)).toBe(false);
		expect(
			hasBrief(description({ comments: "Description unavailable." }))
		).toBe(false);
		expect(hasBrief(description({ habit: "Herb." }))).toBe(true);
	});
});

describe("distributionText", () => {
	const entries: Distribution[] = [
		{
			name_id: 1,
			area_code: "JAF",
			area_name: "Jarrah Forest",
			layer_code: "IBRA",
			entry_count: 1,
		},
		{
			name_id: 1,
			area_code: "WAR",
			area_name: "Warren",
			layer_code: "IBRA",
			entry_count: 1,
		},
		{
			name_id: 1,
			area_code: "ALBANY, CITY OF",
			area_name: "Albany",
			layer_code: "LGA",
			entry_count: 1,
		},
	];

	it("lists one layer's areas ending with a full stop", () => {
		expect(distributionText(entries, "IBRA")).toBe("Jarrah Forest, Warren.");
		expect(distributionText(entries, "LGA")).toBe("Albany.");
		expect(distributionText(entries, "IMCRA")).toBe("");
	});
});

describe("formatLgaName", () => {
	it("title-cases local government area codes", () => {
		expect(formatLgaName("AUGUSTA-MARGARET RIVER, SHIRE OF")).toBe(
			"Augusta-Margaret River"
		);
		expect(formatLgaName("PEPPERMINT GROVE, SHIRE OF")).toBe(
			"Peppermint Grove"
		);
		expect(formatLgaName("SHIRE OF EXAMPLE")).toBe("Shire of Example");
	});
});

describe("profileBreadcrumb", () => {
	it("links the family and genus above a species", () => {
		const crumbs = profileBreadcrumb(byId(85), [byId(22735), byId(20917)]);
		expect(crumbs.map((c) => [c.link, c.active])).toEqual([
			["/browse/profile/22735", false],
			["/browse/profile/20917", false],
			[null, true],
		]);
	});

	it("adds a browse link after a family", () => {
		const crumbs = profileBreadcrumb(byId(22735), []);
		expect(crumbs).toHaveLength(2);
		expect(crumbs[1]).toMatchObject({
			text: "Browse taxa\u2026",
			link: "/browse/family/22735",
		});
	});

	it("names the plant kingdom Plants", () => {
		const kingdom = {
			...byId(22735),
			id: 1,
			rank_id: 10,
			rank_name: "Kingdom",
			name1: "Plantae",
		};
		expect(profileBreadcrumb(byId(85), [kingdom])[0].text).toBe("Plants");
	});
});
