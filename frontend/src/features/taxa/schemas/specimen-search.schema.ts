import { z } from "zod";
import type { SpecimenSearchParams } from "@/shared/types";

// The specimen search keeps the original site's query string so existing
// links keep working: /search/specimen?genus=acacia&state=WA&type=all.
const text = z
	.string()
	.trim()
	.optional()
	.transform((value) => value ?? "");

export const specimenSearchSchema = z.object({
	genus: text,
	species: text,
	infrasp: text,
	collector: text,
	collno: text,
	sheetno: z
		.string()
		.trim()
		.regex(/^\d{0,9}$/)
		.optional()
		.transform((value) => value ?? ""),
	locality: text,
	state: text,
	origin: text,
	duplicates: text,
	type: z.enum(["sum", "all"]).default("sum"),
});

export type SpecimenSearchOutput = z.output<typeof specimenSearchSchema>;

export const specimenSearchDefaults: SpecimenSearchOutput = {
	genus: "",
	species: "",
	infrasp: "",
	collector: "",
	collno: "",
	sheetno: "",
	locality: "",
	state: "WA",
	origin: "",
	duplicates: "",
	type: "sum",
};

/** The largest page number accepted. */
export const SPECIMEN_MAX_PAGE = 500_000;

/** Reads the form values from a query string; `id` is an older name for `sheetno`. */
export const specimenValuesFromParams = (source: URLSearchParams): unknown => {
	const raw: Record<string, string> = {};
	for (const key of Object.keys(specimenSearchDefaults)) {
		const value =
			key === "sheetno"
				? (source.get(key) ?? source.get("id"))
				: source.get(key);
		if (value !== null) raw[key] = value;
	}
	return raw;
};

/** Whether no term other than the state and report type has been entered. */
export const isEmptySpecimenSearch = (values: SpecimenSearchOutput): boolean =>
	Object.entries(values).every(
		([key, value]) => key === "state" || key === "type" || !value
	);

/** The page number in a query string, or null when it is not acceptable. */
export const specimenPageFromParams = (
	source: URLSearchParams
): number | null => {
	const value = source.get("page");
	if (value === null) return 1;
	return /^\d+$/.test(value) &&
		Number(value) > 0 &&
		Number(value) <= SPECIMEN_MAX_PAGE
		? Number(value)
		: null;
};

/** Converts the form's values to the specimen search endpoint's parameters. */
export const toSpecimenSearchParams = (
	values: SpecimenSearchOutput,
	page: number,
	pageSize: number
): SpecimenSearchParams => {
	const params: SpecimenSearchParams = { page, page_size: pageSize };
	const set = <K extends keyof SpecimenSearchParams>(
		key: K,
		value: SpecimenSearchParams[K] | ""
	) => {
		if (value !== "") params[key] = value as SpecimenSearchParams[K];
	};
	set("genus", values.genus);
	set("species", values.species);
	set("infraspecies", values.infrasp);
	set("collector", values.collector);
	set("collector_number", values.collno);
	set("specimen_id", values.sheetno);
	set("locality", values.locality);
	set("state", values.state);
	set("acquired_from", values.origin);
	set("duplicates_to", values.duplicates);
	return params;
};

/** The terms searched, as the original site words them above the results. */
export const specimenSummary = (values: SpecimenSearchOutput): string =>
	[
		["Genus", values.genus],
		["Species", values.species],
		["Infraspecies", values.infrasp],
		["Collector", values.collector],
		["Collector’s Number", values.collno],
		["Locality", values.locality],
		["State", values.state],
		["Origin", values.origin],
		["Duplicates", values.duplicates],
		["Id", values.sheetno],
	]
		.filter(([, value]) => value)
		.map(([label, value]) => `${label}:${value}`)
		.join(" ");
