import { censusNameText } from "@/shared/utils";
import type { Name } from "@/shared/types";

/** One link in the letter navigation above and below browse results. */
export interface PageNavItem {
	text: string;
	link: string;
	active: boolean;
}

export interface PageNav {
	previous: string | null;
	next: string | null;
	items: PageNavItem[];
}

/**
 * Builds the letter navigation for family browsing. Letters link to
 * /browse/family/{letter}; previous and next appear only when there is a
 * letter on that side of the current one.
 */
export const buildLetterNav = (
	letters: string[],
	current: string | null
): PageNav => {
	const lower = letters.map((letter) => letter.toLowerCase());
	const index = current ? lower.indexOf(current.toLowerCase()) : -1;
	const link = (letter: string) => `/browse/family/${letter}`;
	return {
		previous: index > 0 ? link(lower[index - 1]) : null,
		next:
			index >= 0 && index < lower.length - 1 ? link(lower[index + 1]) : null,
		items: lower.map((letter, i) => ({
			text: letter.toUpperCase(),
			link: link(letter),
			active: i === index,
		})),
	};
};

/** How the expand or collapse control at the start of a result row behaves. */
export interface HierarchyNav {
	/** Where the control goes, or null when it is a disabled button. */
	link: string | null;
	title: string;
	icon: "chevrons-right" | "chevrons-down" | "chevron-right" | "chevron-down";
	variant: "primary" | "outline-secondary" | "link";
}

export interface HierarchyNavOptions {
	/** The row is a family at the top of the family tree (expands to genera). */
	familyTop?: boolean;
	/** The row is a genus at the top of the genus tree (expands to species). */
	genusTop?: boolean;
}

const firstLetter = (value: string | null) =>
	(value ?? "").charAt(0).toLowerCase();

/** The expand or collapse control for a row in a browse or search result. */
export const hierarchyNav = (
	name: Name,
	{ familyTop = false, genusTop = false }: HierarchyNavOptions = {}
): HierarchyNav => {
	const familyIcon = familyTop ? "chevrons-right" : "chevrons-down";
	const genusIcon = genusTop ? "chevron-right" : "chevron-down";
	const isFamily = name.rank_name === "Family";
	const isGenus = name.rank_name === "Genus";
	if (!name.is_current) {
		if (isFamily || isGenus) {
			return {
				link: null,
				title: "Browsing is not available for non-current names",
				icon: isFamily ? familyIcon : genusIcon,
				variant: "outline-secondary",
			};
		}
		return {
			link: null,
			title: "Browsing is not available for non-current names",
			icon: "chevron-right",
			variant: "link",
		};
	}
	if (isFamily) {
		const family = name.family ?? name.name1 ?? "";
		return familyTop
			? {
					link: `/browse/family/${name.id}`,
					title: `Browse to ${family}`,
					icon: familyIcon,
					variant: "primary",
				}
			: {
					link: `/browse/family/${firstLetter(family)}`,
					title: `Browse to all families beginning with the letter ${firstLetter(family).toUpperCase()}`,
					icon: familyIcon,
					variant: "primary",
				};
	}
	if (isGenus) {
		const genus = name.name1 ?? "";
		return genusTop
			? {
					link: `/search/advanced?genus=${encodeURIComponent(genus.toLowerCase())}`,
					title: `Browse to all names in genus ${genus}`,
					icon: genusIcon,
					variant: "primary",
				}
			: {
					link: `/browse/family/${name.family_id ?? ""}`,
					title: `Browse to all names in family ${name.family ?? ""}`,
					icon: genusIcon,
					variant: "primary",
				};
	}
	return {
		link: null,
		title: `Browsing is not available for names at ${name.rank_name} rank`,
		icon: "chevron-right",
		variant: "link",
	};
};

/** A toolbar button on a result row: a link when available, else disabled. */
export interface ToolbarButton {
	key: string;
	link: string | null;
	title: string;
}

/** The specimen search link for a name, as the original site builds it. */
export const specimenLink = (name: Name): string => {
	const params = new URLSearchParams();
	if (name.name1) params.set("genus", name.name1.toLowerCase());
	if (name.name2) params.set("species", name.name2.toLowerCase());
	const infra = name.name4 || name.name3;
	if (infra) params.set("infrasp", infra.toLowerCase());
	params.set("state", "WA");
	params.set("type", "all");
	return `/search/specimen?${params.toString()}`;
};

/** The conservation code shown on a result row, ignoring "C" (not listed). */
export const listedCode = (name: Name): string | null =>
	name.conservation_code && name.conservation_code !== ("C" as string)
		? name.conservation_code
		: null;

/** The buttons on the right of a result row, in display order. */
export const toolbarButtons = (name: Name): ToolbarButton[] => {
	const full = name.full_name || censusNameText(name);
	const code = listedCode(name);
	const status = name.naturalised_status;
	let statusButton: ToolbarButton;
	if (code) {
		statusButton = {
			key: "status",
			link: "/help/conservation-codes",
			title: `${full} has conservation code ${code}`,
		};
	} else if (status === "A") {
		statusButton = {
			key: "status",
			link: "/help/searchicons",
			title: `${full} is alien to Western Australia`,
		};
	} else if (status === "M") {
		statusButton = {
			key: "status",
			link: "/help/searchicons",
			title: `${full} has mixed naturalised status in Western Australia`,
		};
	} else if (status === "U") {
		statusButton = {
			key: "status",
			link: "/help/searchicons",
			title: `${full} has uncertain naturalised status in Western Australia`,
		};
	} else {
		statusButton = {
			key: "status",
			link: null,
			title: `${full} is native and not threatened`,
		};
	}
	const speciesOrLower = name.rank_id >= 220;
	return [
		statusButton,
		{
			key: "fixname",
			link: `/help/fixname/${name.id}`,
			title: `Suggest a correction for ${full}`,
		},
		{
			key: "current",
			link: `/search/current/${name.id}`,
			title: `${full} is${name.is_current ? "" : " not"} current`,
		},
		name.is_current && name.has_photo
			? {
					key: "photo",
					link: `/browse/image/${name.id}`,
					title: `Photo of ${full}`,
				}
			: {
					key: "photo",
					link: null,
					title: `A photo of ${full} is not available`,
				},
		name.is_current
			? {
					key: "profile",
					link: `/browse/profile/${name.id}`,
					title: `Profile of ${full}`,
				}
			: {
					key: "profile",
					link: null,
					title: `A profile of ${full} is not available`,
				},
		name.is_current && name.has_key
			? {
					key: "key",
					link: `/keys/taxon/${name.id}`,
					title: `Interactive key to ${full}`,
				}
			: { key: "key", link: null, title: `A key to ${full} is not available` },
		name.is_current && speciesOrLower
			? {
					key: "specimen",
					link: specimenLink(name),
					title: `Specimens of ${full}`,
				}
			: {
					key: "specimen",
					link: null,
					title: speciesOrLower
						? `Specimens of ${full} are not available`
						: `Specimen browsing is not available for taxa at ${name.rank_name} rank`,
				},
	];
};
