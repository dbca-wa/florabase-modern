import { describe, expect, it } from "vitest";
import {
	advancedSearchDefaults,
	advancedSearchSchema,
	isEmptySearch,
	pageFromParams,
	searchValuesFromParams,
} from "./search.schema";

const parse = (query: string) =>
	advancedSearchSchema.safeParse(
		searchValuesFromParams(new URLSearchParams(query))
	);

describe("advancedSearchSchema", () => {
	it("reads the original site's query string", () => {
		const result = parse(
			"genus=%20acacia%20&origin[]=n&origin[]=a&f[]=IBRA_AVW&op=union"
		);
		expect(result.success).toBe(true);
		expect(result.data).toMatchObject({
			genus: "acacia",
			origin: ["n", "a"],
			f: ["IBRA_AVW"],
			op: "union",
		});
	});

	it("accepts repeated plain keys for lists", () => {
		const result = parse("f=IBRA_AVW&f=IBRA_CAR");
		expect(result.data?.f).toEqual(["IBRA_AVW", "IBRA_CAR"]);
	});

	it("rejects more than four areas and a non-numeric name id", () => {
		expect(parse("f[]=A_1&f[]=A_2&f[]=A_3&f[]=A_4&f[]=A_5").success).toBe(
			false
		);
		expect(parse("id=abc").success).toBe(false);
	});
});

describe("isEmptySearch", () => {
	it("treats the defaults, and the operation alone, as empty", () => {
		expect(isEmptySearch(advancedSearchDefaults)).toBe(true);
		expect(isEmptySearch({ ...advancedSearchDefaults, op: "union" })).toBe(
			true
		);
	});

	it("is false once any term is present", () => {
		expect(isEmptySearch({ ...advancedSearchDefaults, habit: "tree" })).toBe(
			false
		);
		expect(isEmptySearch({ ...advancedSearchDefaults, origin: ["n"] })).toBe(
			false
		);
	});
});

describe("pageFromParams", () => {
	it("defaults to the first page", () => {
		expect(pageFromParams(new URLSearchParams())).toBe(1);
	});

	it("rejects pages that are not positive whole numbers or are too large", () => {
		for (const bad of ["0", "-1", "abc", "1.5", "50001"]) {
			expect(pageFromParams(new URLSearchParams({ page: bad }))).toBeNull();
		}
		expect(pageFromParams(new URLSearchParams({ page: "7" }))).toBe(7);
	});
});
