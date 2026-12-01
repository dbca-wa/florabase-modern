import type { StatisticsYear } from "@/shared/types";

const VASCULAR = ["DICOT", "FERN", "GYMNO", "MONOCOT"];
const CRYPTOGAM = [
	"ALGA",
	"FUNGUS",
	"LICHEN",
	"MOSS",
	"LIVERWORT",
	"SLIMEMOULD",
];

const group = (categoryId: string): "v" | "c" | null => {
	if (VASCULAR.includes(categoryId)) return "v";
	if (CRYPTOGAM.includes(categoryId)) return "c";
	return null;
};

const format = new Intl.NumberFormat("en-AU", { maximumFractionDigits: 0 });

export interface StatisticsTable {
	/** Column headings after the leading "Statistic" column. */
	head: string[];
	rows: { id: string; name: string; cells: string[] }[];
}

/** A count, or a dash when the row has no calculated value to total. */
const total = (value: number | null, rowHasNumber: boolean): string =>
	value !== null && Number.isInteger(value) && rowHasNumber
		? format.format(value)
		: "-";

/**
 * Lays a year's statistics out as the original table: vascular groups, their
 * total (Va), cryptogam groups, their total (Cr), then the overall total.
 */
export const buildStatisticsTable = (data: StatisticsYear): StatisticsTable => {
	const head: string[] = [];
	const vascular = data.categories.filter((c) => group(c.id) === "v");
	const cryptogams = data.categories.filter((c) => group(c.id) === "c");
	head.push(...vascular.map((c) => c.code), "Va");
	head.push(...cryptogams.map((c) => c.code), "Cr", "Total");

	const rows = data.data.map((row) => {
		const vascularCells: string[] = [];
		const cryptogamCells: string[] = [];
		let vascularTotal: number | null = null;
		let cryptogamTotal: number | null = null;
		let overall = 0;
		let rowHasNumber = false;
		for (const entry of row.entries) {
			const counted = entry.value !== null && Number.isInteger(entry.value);
			if (counted) rowHasNumber = true;
			const kind = group(entry.cid);
			const cells = kind === "v" ? vascularCells : cryptogamCells;
			if (kind) {
				cells.push(counted ? format.format(entry.value as number) : "-");
				if (counted) {
					if (kind === "v") {
						vascularTotal = (vascularTotal ?? 0) + (entry.value as number);
					} else {
						cryptogamTotal = (cryptogamTotal ?? 0) + (entry.value as number);
					}
				}
			}
			if (counted) overall += entry.value as number;
		}
		return {
			id: row.id,
			name: data.types.find((t) => t.id === row.id)?.name ?? row.id,
			cells: [
				...vascularCells,
				total(vascularTotal, rowHasNumber),
				...cryptogamCells,
				total(cryptogamTotal, rowHasNumber),
				total(overall, rowHasNumber),
			],
		};
	});
	return { head, rows };
};

/** The defined terms under the table: each statistic, plus two general terms. */
export const buildDefinitions = (
	data: StatisticsYear
): { name: string; text: string }[] =>
	[
		...data.types.map((t) => ({ name: t.name, text: t.description })),
		{ name: "Species", text: "A name at the rank of species." },
		{
			name: "Taxon (plural: Taxa)",
			text: "Commonly refers to a published name at any rank, but these statistics only refer to taxa at or below species rank.",
		},
	].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

/** The year navigation: a link per year with previous and next around the current one. */
export const buildYearNav = (years: number[], current: number) => {
	const index = years.indexOf(current);
	const link = (year: number) => `/statistics/${year}`;
	return {
		previous: index > 0 ? link(years[index - 1]) : null,
		next:
			index >= 0 && index < years.length - 1 ? link(years[index + 1]) : null,
		items: years.map((year) => ({
			text: String(year),
			link: link(year),
			active: year === current,
		})),
	};
};
