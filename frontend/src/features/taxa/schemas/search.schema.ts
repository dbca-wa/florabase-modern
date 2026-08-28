import { z } from "zod";
import type { NameSearchParams } from "@/shared/types";

// Validation and normalisation for the advanced name-search form.
//
// Every field is optional: an empty form is a valid (broad) search. Text fields
// are trimmed so stray whitespace never leaks into the query string.

const optionalText = z
	.string()
	.trim()
	.optional()
	.transform((value) => value ?? "");

export const advancedSearchSchema = z.object({
	search: optionalText,
	family: optionalText,
	genus: optionalText,
	species: optionalText,
	infraspecies: optionalText,
	author: optionalText,
	vernacular: optionalText,
	conservation_code: optionalText,
	current_only: z.boolean().default(false),
});

export type AdvancedSearchInput = z.input<typeof advancedSearchSchema>;
export type AdvancedSearchOutput = z.output<typeof advancedSearchSchema>;

/** Default values for the form; matches the schema shape. */
export const advancedSearchDefaults: AdvancedSearchOutput = {
	search: "",
	family: "",
	genus: "",
	species: "",
	infraspecies: "",
	author: "",
	vernacular: "",
	conservation_code: "",
	current_only: false,
};

/** Build URL search params from validated form values, dropping empty fields. */
export const searchValuesToParams = (
	values: AdvancedSearchOutput
): URLSearchParams => {
	const params = new URLSearchParams();
	const append = (key: string, value: string) => {
		if (value) params.set(key, value);
	};

	append("search", values.search);
	append("family", values.family);
	append("genus", values.genus);
	append("species", values.species);
	append("infraspecies", values.infraspecies);
	append("author", values.author);
	append("vernacular", values.vernacular);
	append("conservation_code", values.conservation_code);
	if (values.current_only) params.set("current_only", "true");

	return params;
};

/** Read a NameSearchParams object back out of URL search params. */
export const paramsToSearchParams = (
	source: URLSearchParams
): NameSearchParams => {
	const params: NameSearchParams = {};
	const text = (key: keyof NameSearchParams) => {
		const value = source.get(key as string);
		if (value) {
			(params[key] as string) = value;
		}
	};

	text("search");
	text("family");
	text("genus");
	text("species");
	text("author");
	text("vernacular");
	text("conservation_code");
	if (source.get("current_only") === "true") {
		params.current_only = true;
	}
	const page = Number(source.get("page"));
	if (page > 0) params.page = page;

	return params;
};
