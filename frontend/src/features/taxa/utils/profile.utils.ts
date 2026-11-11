import type {
	AreaLayer,
	Description,
	Distribution,
	Name,
} from "@/shared/types";

const CODE_LABELS: Record<string, string> = {
	T: "Threatened",
	X: "Presumed Extinct",
	P1: "Priority One",
	P2: "Priority Two",
	P3: "Priority Three",
	P4: "Priority Four",
	P5: "Priority Five",
	"1": "Priority One",
	"2": "Priority Two",
	"3": "Priority Three",
	"4": "Priority Four",
	"5": "Priority Five",
	IA: "Birds protected under an international agreement",
	S: "Other specially protected fauna",
};

/** The long form of a conservation code, "Not threatened" when unlisted. */
export const conservationCodeLabel = (code: string | null): string =>
	(code && CODE_LABELS[code]) || "Not threatened";

/** Whether a code is a real listing rather than empty or "C". */
export const hasConservationCode = (code: string | null): code is string =>
	!!code && code !== "C";

/**
 * The short description as the original site builds it: the descriptive
 * fields joined in a fixed order with single spaces.
 */
export const briefDescription = (description: Description | null): string => {
	if (!description) return "";
	return [
		description.perennation,
		description.life_form,
		description.habit,
		description.height,
		description.comments,
		description.flower_colour,
		description.phenology,
		description.soil_type,
		description.habitat,
	]
		.filter((part): part is string => !!part)
		.join(" ");
};

/**
 * Whether a profile has a short description. Descriptions whose comments say
 * only "Description unavailable" count as empty.
 */
export const hasBrief = (description: Description | null): boolean => {
	if (!description) return false;
	const comments = description.comments?.toLowerCase().replace(/\./g, "");
	return comments !== "description unavailable";
};

const LGA_EDGE_CASES: [string, string][] = [
	["Augusta-margaret", "Augusta-Margaret"],
	["Bridgetown-greenbushes", "Bridgetown-Greenbushes"],
	["Broomehill-tambellup", "Broomehill-Tambellup"],
	["Derby-west", "Derby-West"],
	["Donnybrook-balingup", "Donnybrook-Balingup"],
	["Geraldton-greenough", "Geraldton-Greenough"],
	["Kalgoorlie-boulder", "Kalgoorlie-Boulder"],
	["Serpentine-jarrahdale", "Serpentine-Jarrahdale"],
	["Wongan-ballidu", "Wongan-Ballidu"],
	["Wyndham-east", "Wyndham-East"],
];

/**
 * Formats a local government area code such as "ALBANY, CITY OF" as
 * "Albany", matching the original site's title casing.
 */
export const formatLgaName = (code: string): string => {
	let result = code.replace(/, (CITY|TOWN|SHIRE) OF$/, "");
	result = result
		.toLowerCase()
		.replace(
			/(^|\s)(\S)/g,
			(_, space: string, letter: string) => space + letter.toUpperCase()
		)
		.replace(/ Of /g, " of ");
	for (const [from, to] of LGA_EDGE_CASES) {
		result = result.split(from).join(to);
	}
	return result;
};

/** The comma-separated list of areas in one layer, ending with a full stop. */
export const distributionText = (
	distribution: Distribution[],
	layer: AreaLayer
): string => {
	const areas = distribution
		.filter((entry) => entry.layer_code === layer)
		.map((entry) =>
			layer === "LGA" ? formatLgaName(entry.area_code) : entry.area_name
		);
	return areas.length > 0 ? `${areas.join(", ")}.` : "";
};

/** One item in the profile breadcrumb. */
export interface ProfileCrumb {
	key: string;
	/** The name shown, or null for fixed text. */
	name: Name | null;
	text?: string;
	link: string | null;
	active: boolean;
}

/**
 * The breadcrumb above a profile: the ancestors from kingdom down, then the
 * name itself. Families and genera link to their profiles; a family or genus
 * profile gets a final "Browse taxa…" link instead.
 */
export const profileBreadcrumb = (
	name: Name,
	ancestors: Name[]
): ProfileCrumb[] => {
	const crumbs: ProfileCrumb[] = [];
	for (const crumb of [...ancestors, name]) {
		const self = crumb.id === name.id;
		const base = { key: String(crumb.id), name: crumb, active: self };
		if (crumb.rank_id === 10) {
			crumbs.push(
				crumb.name1 === "Plantae"
					? { ...base, name: null, text: "Plants", link: null }
					: { ...base, link: null }
			);
		} else if (crumb.rank_id === 140 || crumb.rank_id === 180) {
			if (name.rank_id !== crumb.rank_id) {
				crumbs.push({ ...base, link: `/browse/profile/${crumb.id}` });
			} else {
				crumbs.push({ ...base, link: null });
				crumbs.push({
					key: "browse",
					name: null,
					text: "Browse taxa\u2026",
					link:
						crumb.rank_id === 140
							? `/browse/family/${name.id}`
							: `/search/advanced?genus=${encodeURIComponent((crumb.name1 ?? "").toLowerCase())}`,
					active: false,
				});
			}
		} else if (crumb.rank_id > 180 && crumb.rank_id !== name.rank_id) {
			crumbs.push({ ...base, link: `/browse/profile/${crumb.id}` });
		} else {
			crumbs.push({ ...base, link: null });
		}
	}
	return crumbs;
};
