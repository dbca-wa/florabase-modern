import { describe, expect, it } from "vitest";
import type { StatisticsYear } from "@/shared/types";
import {
	buildDefinitions,
	buildStatisticsTable,
	buildYearNav,
} from "./statistics.utils";

const data: StatisticsYear = {
	year: 2020,
	types: [
		{ id: "B", name: "Bravo", description: "Second", order: 2 },
		{ id: "A", name: "Alpha", description: "First", order: 1 },
	],
	categories: [
		{ id: "FERN", name: "Pteridophytes", code: "P", order: 1 },
		{ id: "DICOT", name: "Dicotyledons", code: "D", order: 2 },
		{ id: "FUNGUS", name: "Fungi", code: "F", order: 3 },
	],
	data: [
		{
			id: "A",
			entries: [
				{ cid: "FERN", value: 1500 },
				{ cid: "DICOT", value: 2 },
				{ cid: "FUNGUS", value: 3 },
			],
		},
		{
			id: "B",
			entries: [
				{ cid: "FERN", value: null },
				{ cid: "DICOT", value: null },
				{ cid: "FUNGUS", value: null },
			],
		},
	],
};

describe("buildStatisticsTable", () => {
	it("orders columns as vascular groups, Va, cryptogam groups, Cr and Total", () => {
		expect(buildStatisticsTable(data).head).toEqual([
			"P",
			"D",
			"Va",
			"F",
			"Cr",
			"Total",
		]);
	});

	it("totals each group and the row, formatting thousands", () => {
		const [first] = buildStatisticsTable(data).rows;
		expect(first.name).toBe("Alpha");
		expect(first.cells).toEqual(["1,500", "2", "1,502", "3", "3", "1,505"]);
	});

	it("shows dashes where no calculation was made", () => {
		const second = buildStatisticsTable(data).rows[1];
		expect(second.cells).toEqual(["-", "-", "-", "-", "-", "-"]);
	});
});

describe("buildDefinitions", () => {
	it("adds the general terms and sorts by name", () => {
		expect(buildDefinitions(data).map((term) => term.name)).toEqual([
			"Alpha",
			"Bravo",
			"Species",
			"Taxon (plural: Taxa)",
		]);
	});
});

describe("buildYearNav", () => {
	it("links every year with previous and next around the current one", () => {
		const nav = buildYearNav([2023, 2024, 2025], 2024);
		expect(nav.previous).toBe("/statistics/2023");
		expect(nav.next).toBe("/statistics/2025");
		expect(nav.items.map((item) => item.active)).toEqual([false, true, false]);
	});

	it("has no next link on the latest year", () => {
		expect(buildYearNav([2024, 2025], 2025).next).toBeNull();
	});
});
