import type {
	Name,
	NameSearchParams,
	NameSearchResponse,
} from "@/shared/types";
import type { AdvancedSearchOutput } from "../schemas/search.schema";
import type { PageNav } from "./browse.utils";
import { AREA_GROUPS, FLOWERING_TIME_OPTIONS } from "./search.constants";

/** Names per page of search results. */
export const SEARCH_PAGE_SIZE = 20;

/** The most page links shown at once. */
const LINK_MAX = 20;

/**
 * Builds the numbered page links for a result set, as the original site does:
 * every page when there are few, otherwise a window of links around the
 * current page. Previous and next appear when the neighbouring page is in
 * the window.
 */
export const buildPageNav = (
	totalRows: number,
	pageRows: number,
	currentPage: number,
	linkFor: (page: number) => string
): PageNav => {
	const half = Math.ceil(LINK_MAX / 2);
	const totalPages = Math.ceil(totalRows / pageRows);
	let first = 1;
	let last = LINK_MAX;
	if (totalPages <= LINK_MAX) {
		last = totalPages;
	} else if (currentPage > half) {
		if (currentPage >= totalPages - half) {
			first = totalPages - LINK_MAX;
			last = totalPages;
		} else {
			first = currentPage - half;
			last = currentPage + half;
		}
	}
	const nav: PageNav = { previous: null, next: null, items: [] };
	for (let page = first; page <= last; page++) {
		const link = linkFor(page);
		if (page === currentPage - 1) nav.previous = link;
		else if (page === currentPage + 1) nav.next = link;
		nav.items.push({ text: String(page), link, active: page === currentPage });
	}
	return nav;
};

/** The address of a page of results: the same query with its page number replaced. */
export const pageLink = (
	pathname: string,
	params: URLSearchParams,
	page: number
): string => {
	const next = new URLSearchParams();
	params.forEach((value, key) => {
		if (key !== "page") next.append(key, value);
	});
	next.set("page", String(page));
	return `${pathname}?${next.toString()}`;
};

const compareText = (a: string | null, b: string | null): number => {
	if (!a && !b) return 0;
	if (!a) return -1;
	if (!b) return 1;
	return a.localeCompare(b, "en-AU");
};

/** Families carry their name in name1 here but have no genus in the census. */
const genusOf = (name: Name): string | null =>
	name.rank_name === "Family" ? null : name.name1;

/** Census order: family, genus, species, infraspecific ranks, then author. */
const compareNames = (a: Name, b: Name): number =>
	compareText(a.family ?? a.name1, b.family ?? b.name1) ||
	compareText(genusOf(a), genusOf(b)) ||
	compareText(a.name2, b.name2) ||
	compareText(a.name3, b.name3) ||
	compareText(a.name4, b.name4) ||
	compareText(a.rank3, b.rank3) ||
	compareText(a.rank4, b.rank4) ||
	compareText(a.author, b.author);

/**
 * The rows to show for a page of results: the matches plus the family and
 * genus names above them, each once, in census order.
 */
export const withParents = (response: NameSearchResponse): Name[] => {
	const seen = new Set<number>();
	return [...response.results, ...response.parents]
		.filter((name) => !seen.has(name.id) && seen.add(name.id))
		.sort(compareNames);
};

/** The first and last record numbers on a page, counting from 1. */
export const rowRange = (
	total: number,
	pageRows: number,
	page: number
): { first: number; last: number } => ({
	first: (page - 1) * pageRows + 1,
	last: Math.min(page * pageRows, total),
});

const ORIGIN_CODES: Record<string, string> = {
	n: "N",
	m: "M",
	a: "A",
	u: "U",
};

/** Converts the form's values to the search endpoint's query parameters. */
export const toNameSearchParams = (
	values: AdvancedSearchOutput,
	page: number
): NameSearchParams => {
	const params: NameSearchParams = { page, page_size: SEARCH_PAGE_SIZE };
	const set = <K extends keyof NameSearchParams>(
		key: K,
		value: NameSearchParams[K] | ""
	) => {
		if (value !== "") params[key] = value as NameSearchParams[K];
	};
	set("supra_code", values.scode);
	set("family", values.family);
	set("genus", values.genus);
	set("species", values.species);
	set("infraspecies", values.infrasp);
	set("author", values.author);
	set("vernacular", values.common);
	set("conservation_code", values.conscode);
	set("is_current", values.current);
	set("informal", values.ms);
	set("name_id", values.id);
	set("reference", values.reference);
	set("photo_exists", values.photo);
	set("flower_colour", values.colour);
	set("phenology", values.fltime);
	set("habitat", values.habitat);
	set("habit", values.habit);
	set("soil_type", values.soiltype);
	if (values.origin.length > 0) {
		params.origin = values.origin.map((o) => ORIGIN_CODES[o]).join(",");
	}
	if (values.f.length > 0) {
		params.features = values.f.join(",");
		params.op = values.op === "union" ? "union" : "intersection";
	}
	return params;
};

const ORIGIN_TEXT: Record<string, string> = {
	n: "native in entire range",
	m: "native in part of range",
	a: "alien",
	u: "uncertain",
};

/** A search term as shown in the summary above the results. */
export interface SearchSummaryItem {
	label: string;
	value: string;
}

/** The area layer and short code of a feature value such as IBRA_SUB_AVW01. */
const splitFeature = (value: string): [string, string] => {
	const group = [...AREA_GROUPS]
		.sort((a, b) => b.value.length - a.value.length)
		.find((g) => value.startsWith(`${g.value}_`));
	return group
		? [group.value, value.slice(group.value.length + 1)]
		: ["", value];
};

/** The terms of a search in the order the original site lists them. */
export const searchSummary = (
	values: AdvancedSearchOutput
): SearchSummaryItem[] => {
	const items: SearchSummaryItem[] = [];
	const add = (label: string, value: string) => {
		if (value) items.push({ label, value });
	};
	add("NameId", values.id);
	add("Family", values.family);
	add("Genus", values.genus);
	add("Species", values.species);
	add("Infraspecies", values.infrasp);
	add("Author", values.author);
	add("Informal", values.ms === "*" ? "any" : values.ms);
	add("Common Name", values.common);
	add("Conservation Code", values.conscode === "*" ? "any" : values.conscode);
	add("Current", values.current);
	add("Origin", values.origin.map((o) => ORIGIN_TEXT[o]).join(", "));
	add("Reference", values.reference);
	add("Photo", values.photo);
	add("Colour", values.colour);
	add(
		"Flowers In",
		FLOWERING_TIME_OPTIONS.find((o) => o.value === values.fltime)?.label ?? ""
	);
	add("Habitat", values.habitat);
	add("Habit", values.habit);
	add("Soil Type", values.soiltype);
	add("Supra Code", values.scode);
	if (values.f.length > 0) {
		const layers = new Map<string, string[]>();
		for (const feature of values.f) {
			const [layer, code] = splitFeature(feature);
			layers.set(layer, [...(layers.get(layer) ?? []), code]);
		}
		add(
			"Distribution",
			[...layers]
				.map(([layer, codes]) => `${layer} (${codes.join(", ")})`)
				.join(", ")
		);
		add("Operation", values.op);
	}
	return items;
};
