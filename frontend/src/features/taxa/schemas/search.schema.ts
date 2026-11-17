import { z } from "zod";
import { MAX_AREAS } from "../utils/search.constants";

// The advanced name search keeps the original site's query string, so existing
// links and bookmarks keep working: /search/advanced?genus=acacia&conscode=T.
// Every field is optional; a search with no terms is rejected by
// isEmptySearch rather than by the schema.
const text = z
	.string()
	.trim()
	.optional()
	.transform((value) => value ?? "");

export const advancedSearchSchema = z.object({
	scode: text,
	family: text,
	genus: text,
	species: text,
	infrasp: text,
	author: text,
	common: text,
	origin: z.array(z.enum(["n", "m", "a", "u"])).default([]),
	conscode: text,
	current: z.enum(["", "yes", "no"]).default(""),
	ms: text,
	id: z
		.string()
		.trim()
		.regex(/^\d{0,6}$/)
		.optional()
		.transform((value) => value ?? ""),
	reference: text,
	photo: z.enum(["", "yes", "no"]).default(""),
	colour: text,
	fltime: text,
	habitat: text,
	habit: text,
	soiltype: text,
	f: z.array(z.string().min(1)).max(MAX_AREAS).default([]),
	op: z.enum(["intersect", "union"]).default("intersect"),
});

export type AdvancedSearchInput = z.input<typeof advancedSearchSchema>;
export type AdvancedSearchOutput = z.output<typeof advancedSearchSchema>;

export const advancedSearchDefaults: AdvancedSearchOutput = {
	scode: "",
	family: "",
	genus: "",
	species: "",
	infrasp: "",
	author: "",
	common: "",
	origin: [],
	conscode: "",
	current: "",
	ms: "",
	id: "",
	reference: "",
	photo: "",
	colour: "",
	fltime: "",
	habitat: "",
	habit: "",
	soiltype: "",
	f: [],
	op: "intersect",
};

const LIST_KEYS = ["origin", "f"] as const;

/** Reads the form values from a query string, accepting `f[]` and `f` alike. */
export const searchValuesFromParams = (source: URLSearchParams): unknown => {
	const raw: Record<string, string | string[]> = {};
	for (const key of Object.keys(advancedSearchDefaults)) {
		if ((LIST_KEYS as readonly string[]).includes(key)) {
			raw[key] = [...source.getAll(`${key}[]`), ...source.getAll(key)].filter(
				Boolean
			);
		} else {
			const value = source.get(key);
			if (value !== null) raw[key] = value;
		}
	}
	return raw;
};

/** Whether no search term at all has been entered. The operation does not count. */
export const isEmptySearch = (values: AdvancedSearchOutput): boolean =>
	Object.entries(values).every(([key, value]) =>
		key === "op" ? true : Array.isArray(value) ? value.length === 0 : !value
	);

/** The page number in a query string, or null when it is not a positive whole number. */
export const pageFromParams = (source: URLSearchParams): number | null => {
	const value = source.get("page");
	if (value === null) return 1;
	return /^\d+$/.test(value) && Number(value) > 0 && Number(value) <= 50_000
		? Number(value)
		: null;
};
