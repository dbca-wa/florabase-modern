import type { Name } from "@/shared/types";

// Scientific-name formatting.
//
// Botanical names italicise the genus and infrageneric/species epithets, but not
// the connecting terms (rank markers like "subsp.", "var.") or the author. Rather
// than emit HTML, the formatter returns typed segments so React renders them
// safely, italicising only the segments flagged as such.

export interface NameSegment {
	text: string;
	italic: boolean;
	bold?: boolean;
}

const ITALIC_RANKS: ReadonlySet<Name["rank"]> = new Set([
	"genus",
	"species",
	"infraspecies",
]);

/**
 * Build display segments for a taxon name.
 *
 * The italic parts (genus, species, infraspecies) come from the structured
 * fields; the author is appended as a non-italic segment. When the structured
 * epithets are absent, the whole name is treated as italic if its rank is a
 * genus or below, otherwise plain.
 */
export const formatScientificName = (name: Name): NameSegment[] => {
	const segments: NameSegment[] = [];
	const italicName = ITALIC_RANKS.has(name.rank);

	const epithets = [name.genus, name.species, name.infraspecies]
		.filter((part): part is string => Boolean(part))
		.join(" ");

	if (epithets) {
		segments.push({ text: epithets, italic: true });
	} else {
		// No structured epithets: fall back to the full name (minus author).
		const base = name.author
			? name.full_name.replace(name.author, "").trim()
			: name.full_name;
		segments.push({ text: base, italic: italicName });
	}

	if (name.author) {
		segments.push({ text: ` ${name.author}`, italic: false });
	}

	return segments;
};

/** Plain-text form of a name (no markup), useful for titles and aria labels. */
export const scientificNameText = (name: Name): string =>
	formatScientificName(name)
		.map((segment) => segment.text)
		.join("")
		.trim();
