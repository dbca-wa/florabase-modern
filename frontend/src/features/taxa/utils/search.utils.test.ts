import { describe, expect, it } from "vitest";
import type { Name, NameSearchResponse } from "@/shared/types";
import { advancedSearchDefaults } from "../schemas/search.schema";
import {
	buildPageNav,
	pageLink,
	rowRange,
	searchSummary,
	toNameSearchParams,
	withParents,
} from "./search.utils";

const link = (page: number) => `/p?page=${page}`;

describe("buildPageNav", () => {
	it("lists every page when there are few", () => {
		const nav = buildPageNav(45, 20, 2, link);
		expect(nav.items.map((i) => i.text)).toEqual(["1", "2", "3"]);
		expect(nav.items.find((i) => i.active)?.text).toBe("2");
		expect(nav.previous).toBe("/p?page=1");
		expect(nav.next).toBe("/p?page=3");
	});

	it("has no previous link on the first page or next on the last", () => {
		expect(buildPageNav(45, 20, 1, link).previous).toBeNull();
		expect(buildPageNav(45, 20, 3, link).next).toBeNull();
	});

	it("caps the links at twenty from the start of a long set", () => {
		const nav = buildPageNav(2000, 20, 1, link);
		expect(nav.items).toHaveLength(20);
		expect(nav.items[19].text).toBe("20");
	});

	it("centres the window on the current page in the middle of a long set", () => {
		const nav = buildPageNav(2000, 20, 40, link);
		expect(nav.items[0].text).toBe("30");
		expect(nav.items[nav.items.length - 1].text).toBe("50");
	});

	it("ends at the last page near the end of a long set", () => {
		const nav = buildPageNav(2000, 20, 99, link);
		expect(nav.items[0].text).toBe("80");
		expect(nav.items[nav.items.length - 1].text).toBe("100");
		expect(nav.next).toBe("/p?page=100");
	});
});

describe("pageLink", () => {
	it("replaces the page and keeps the other terms", () => {
		const params = new URLSearchParams("genus=acacia&page=3&origin[]=n");
		expect(pageLink("/search/advanced", params, 4)).toBe(
			"/search/advanced?genus=acacia&origin%5B%5D=n&page=4"
		);
	});
});

describe("rowRange", () => {
	it("gives the records on a page", () => {
		expect(rowRange(45, 20, 3)).toEqual({ first: 41, last: 45 });
	});
});

describe("toNameSearchParams", () => {
	it("maps the form's names to the search endpoint's", () => {
		const params = toNameSearchParams(
			{
				...advancedSearchDefaults,
				infrasp: "humilis",
				common: "ebony",
				current: "yes",
				origin: ["n", "a"],
				f: ["IBRA_AVW", "BEARD_SW"],
				op: "union",
			},
			2
		);
		expect(params).toEqual({
			page: 2,
			page_size: 20,
			infraspecies: "humilis",
			vernacular: "ebony",
			is_current: "yes",
			origin: "N,A",
			features: "IBRA_AVW,BEARD_SW",
			op: "union",
		});
	});

	it("leaves out the operation when no areas are chosen", () => {
		const params = toNameSearchParams(
			{ ...advancedSearchDefaults, genus: "acacia", op: "union" },
			1
		);
		expect(params.op).toBeUndefined();
	});
});

describe("searchSummary", () => {
	it("lists terms in the original order with readable values", () => {
		const items = searchSummary({
			...advancedSearchDefaults,
			genus: "acacia",
			id: "12",
			conscode: "*",
			origin: ["m"],
			fltime: "3",
			f: ["IBRA_SUB_AVW01", "IBRA_SUB_AVW02", "BEARD_SW"],
			op: "intersect",
		});
		expect(items.map((i) => `${i.label}: ${i.value}`)).toEqual([
			"NameId: 12",
			"Genus: acacia",
			"Conservation Code: any",
			"Origin: native in part of range",
			"Flowers In: March",
			"Distribution: IBRA_SUB (AVW01, AVW02), BEARD (SW)",
			"Operation: intersect",
		]);
	});

	it("is empty for an empty search", () => {
		expect(searchSummary(advancedSearchDefaults)).toEqual([]);
	});
});

const name = (overrides: Partial<Name>): Name =>
	({
		id: 1,
		family: "Fabaceae",
		name1: "Acacia",
		name2: null,
		name3: null,
		name4: null,
		rank3: null,
		rank4: null,
		author: null,
		rank_name: "Species",
		...overrides,
	}) as Name;

describe("withParents", () => {
	it("adds each parent once and puts the family before its genus", () => {
		const family = name({ id: 10, rank_name: "Family", name1: "Fabaceae" });
		const genus = name({ id: 11, rank_name: "Genus" });
		const species = name({ id: 12, name2: "acuminata" });
		const response = {
			count: 2,
			page: 1,
			page_size: 20,
			results: [species, genus],
			parents: [genus, family],
		} as NameSearchResponse;
		expect(withParents(response).map((n) => n.id)).toEqual([10, 11, 12]);
	});
});
