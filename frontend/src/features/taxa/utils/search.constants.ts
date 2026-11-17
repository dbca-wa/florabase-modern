/** A value and its display label in a select list or set of checkboxes. */
export interface SearchOption {
	value: string;
	label: string;
}

const same = (values: string[]): SearchOption[] =>
	values.map((value) => ({ value, label: value }));

export const SUPRA_CODE_OPTIONS: SearchOption[] = [
	{ value: "ALGA", label: "Algae" },
	{ value: "ANGIO", label: "Angiosperms" },
	{ value: "DICOT", label: "Dicots" },
	{ value: "FERN", label: "Ferns" },
	{ value: "FUNGUS", label: "Fungi" },
	{ value: "GYMNO", label: "Gymnosperms" },
	{ value: "LICHEN", label: "Lichens" },
	{ value: "LIVERWORT", label: "Liverworts" },
	{ value: "MONOCOT", label: "Monocots" },
	{ value: "MOSS", label: "Mosses" },
	{ value: "SLIMEMOULD", label: "Slime Moulds" },
];

export const ORIGIN_OPTIONS: SearchOption[] = [
	{ value: "n", label: "Native in entire range" },
	{ value: "m", label: "Native in part of range" },
	{ value: "a", label: "Alien" },
	{ value: "u", label: "Uncertain" },
];

export const CONSERVATION_CODE_OPTIONS: SearchOption[] = [
	{ value: "*", label: "any" },
	{ value: "1", label: "Priority One" },
	{ value: "2", label: "Priority Two" },
	{ value: "3", label: "Priority Three" },
	{ value: "4", label: "Priority Four" },
	{ value: "T", label: "Threatened" },
	{ value: "X", label: "Presumed Extinct" },
];

export const YES_NO_OPTIONS: SearchOption[] = [
	{ value: "yes", label: "Yes" },
	{ value: "no", label: "No" },
];

export const INFORMAL_OPTIONS: SearchOption[] = [
	{ value: "*", label: "any" },
	{ value: "ms", label: "Manuscript" },
	{ value: "pn", label: "Phrase name" },
];

export const FLOWER_COLOUR_OPTIONS = same([
	"black",
	"blue",
	"brown",
	"cream",
	"green",
	"grey",
	"orange",
	"pink",
	"purple",
	"red",
	"silver",
	"violet",
	"white",
	"yellow",
]);

const MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

/** The original list repeats January after December; it is kept as is. */
export const FLOWERING_TIME_OPTIONS: SearchOption[] = [
	...MONTHS,
	"January",
].map((label, index) => ({ value: String((index % 12) + 1), label }));

export const HABITAT_OPTIONS = same([
	"aeolian",
	"beach",
	"boulders",
	"claypans",
	"cliffs",
	"coastal",
	"crabhole",
	"creeks",
	"cropland",
	"depressions",
	"disturbed areas",
	"drainage lines",
	"dunes",
	"floodplains",
	"flowing water",
	"fresh water",
	"gorges",
	"gravel pit",
	"irrigated areas",
	"lawns",
	"mangrove swamps",
	"outcrops",
	"pasture land",
	"plateaus",
	"ranges",
	"road verges",
	"roadsides",
	"salt lakes",
	"salt water",
	"sand hills",
	"sandplain",
	"seasonally - wet areas",
	"seepage areas",
	"summer-damp",
	"swamps",
	"undulating country",
	"watercourses",
	"waterhole",
	"winter-wet",
]);

export const HABIT_OPTIONS = same([
	"climber",
	"grass-like",
	"herb",
	"mallee",
	"shrub",
	"tree",
	"tree-like monocot",
]);

/** Area layers offered by the distribution filter, in display order. */
export const AREA_GROUPS: SearchOption[] = [
	{ value: "BEARD", label: "Beard’s Provinces" },
	{ value: "IBRA", label: "IBRA Bioregions" },
	{ value: "IBRA_SUB", label: "IBRA Subregions" },
	{ value: "IMCRA", label: "IMCRA Meso-scale Regions" },
	{ value: "LGA", label: "Local Government Areas" },
];

/** The most areas that may be chosen at once. */
export const MAX_AREAS = 4;
