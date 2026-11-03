import type { Name } from "@/shared/types";
import type { NameSegment } from "./name-format.utils";

const HIGHER_RANKS: ReadonlySet<string> = new Set([
	"Kingdom",
	"Phylum",
	"Division",
	"Class",
	"Subclass",
	"Order",
	"Subfamily",
]);

interface PartStyle {
	italic: boolean;
	bold: boolean;
}

const PLAIN: PartStyle = { italic: false, bold: false };
const ITALIC: PartStyle = { italic: true, bold: false };

const styled = (text: string, { italic, bold }: PartStyle): NameSegment =>
	bold ? { text, italic, bold } : { text, italic };

const plain = (text: string): NameSegment[] =>
	text ? [styled(text, PLAIN)] : [];

/**
 * One name part with the census hybrid marker applied: a leading "x " becomes
 * a multiplication sign and an inner " x " joins two styled halves.
 */
const namePart = (
	value: string | null,
	style: PartStyle = PLAIN
): NameSegment[] => {
	if (!value) return [];
	if (value.startsWith("x ")) {
		return [styled("\u00d7", PLAIN), styled(value.slice(2), style)];
	}
	const halves = value.split(/ [Xx] /);
	if (halves.length === 2) {
		return [
			styled(halves[0], style),
			styled(" \u00d7 ", PLAIN),
			styled(halves[1], style),
		];
	}
	return [styled(value, style)];
};

/** Joins neighbouring segments that share a style. */
const mergeSegments = (segments: NameSegment[]): NameSegment[] =>
	segments.reduce<NameSegment[]>((merged, segment) => {
		const last = merged[merged.length - 1];
		if (
			last &&
			last.italic === segment.italic &&
			Boolean(last.bold) === Boolean(segment.bold)
		) {
			last.text += segment.text;
		} else {
			merged.push({ ...segment });
		}
		return merged;
	}, []);

/** The trinomial or quadrinomial tail of a name below species rank. */
const infraSegments = (
	name: Name,
	author: string,
	epithet: PartStyle
): NameSegment[] => {
	if (name.name4) {
		const autonym = name.name2 === name.name3 && name.name2 === name.name4;
		return [
			...(autonym ? plain(author) : []),
			...plain(` ${name.rank3 ?? ""} `),
			...namePart(name.name3, ITALIC),
			...plain(` ${name.rank4 ?? ""} `),
			...namePart(name.name4, epithet),
			...(autonym ? [] : plain(author)),
		];
	}
	const autonym = name.name2 === name.name3;
	return [
		...(autonym ? plain(author) : []),
		...plain(` ${name.rank3 ?? ""} `),
		...namePart(name.name3, epithet),
		...(autonym ? [] : plain(author)),
	];
};

/**
 * Formats a name from its census parts the way the original site does:
 * families and genera in bold, genera and lower ranks in italics, rank
 * markers and authors plain, hybrid markers as a multiplication sign, and
 * informal names in lower case after the name.
 */
export const formatCensusName = (name: Name): NameSegment[] => {
	const informal = name.informal?.trim() ?? "";
	const isInformal = informal !== "";
	const epithet: PartStyle = { italic: !isInformal, bold: false };
	const author = name.author?.trim() ? ` ${name.author.trim()}` : "";
	const suffix =
		isInformal && informal !== "PN" ? ` ${informal.toLowerCase()}` : "";
	const rank = name.rank_name;

	let segments: NameSegment[];
	if (HIGHER_RANKS.has(rank)) {
		segments = [...namePart(name.name1), ...plain(author)];
	} else if (rank === "Family") {
		segments = [
			...namePart(name.name1, { italic: false, bold: !isInformal }),
			...plain(author + suffix),
		];
	} else if (rank === "Genus") {
		segments = [
			...namePart(name.name1, { italic: !isInformal, bold: !isInformal }),
			...plain(author + suffix),
		];
	} else if (rank === "Species") {
		segments = [
			...namePart(name.name1, ITALIC),
			...plain(" "),
			...namePart(name.name2, epithet),
			...plain(author + suffix),
		];
	} else {
		segments = [
			...namePart(name.name1, ITALIC),
			...plain(" "),
			...namePart(name.name2, ITALIC),
			...infraSegments(name, author, epithet),
			...plain(suffix),
		];
	}
	return mergeSegments(segments);
};

/** Plain-text form of a census-formatted name. */
export const censusNameText = (name: Name): string =>
	formatCensusName(name)
		.map((segment) => segment.text)
		.join("")
		.trim();
