// Presentation helpers shared by the Nuytsia pages.

/** Format an ISO date as a readable Australian-style date, or return null. */
export const formatPublishedDate = (
	value: string | null | undefined
): string | null => {
	if (!value) return null;
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;
	return date.toLocaleDateString("en-AU", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
};

/** Join a list of author names into a single readable byline. */
export const formatAuthors = (authors: string[] | undefined): string =>
	authors && authors.length > 0 ? authors.join(", ") : "";

/** Format a page range (e.g. "1–28") when both bounds are present. */
export const formatPageRange = (
	start: number | null | undefined,
	end: number | null | undefined
): string | null => {
	if (start == null && end == null) return null;
	if (start != null && end != null) return `${start}–${end}`;
	return String(start ?? end);
};
