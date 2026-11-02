// Search semantics shared by the mock handlers. They follow the original
// site's matching rules so the frontend sees the same results the real
// backend must produce.

/** A searchable value: matched as text, or exactly as an integer. */
export type SearchColumn =
	| { kind: "text"; value: string | null | undefined }
	| { kind: "int"; value: number | null | undefined };

export const text = (value: string | null | undefined): SearchColumn => ({
	kind: "text",
	value,
});
export const int = (value: number | null | undefined): SearchColumn => ({
	kind: "int",
	value,
});

/** Collapse `*`, `.*` and runs of `%` into a single `%` wildcard. */
const cleanToken = (token: string): string =>
	token.replace(/\.\*/g, "%").replace(/[*%]+/g, "%");

const escapeRegExp = (value: string): string =>
	value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Split user input on whitespace into non-empty tokens. */
export const tokenise = (input: string | null | undefined): string[] =>
	(input ?? "")
		.trim()
		.split(/\s+/)
		.filter((token) => token !== "" && cleanToken(token) !== "");

/**
 * Whether a text value matches one token.
 *
 * Plain alphanumeric tokens and simple patterns (letters, digits, `%`, `_`,
 * `-`) match whole words, case-insensitively, with `%` standing for any run of
 * characters. Tokens containing other punctuation match anywhere in the value.
 */
const textMatches = (value: string, rawToken: string): boolean => {
	const token = cleanToken(rawToken);
	if (/^[A-Za-z0-9%_-]+$/.test(token)) {
		const pattern = escapeRegExp(token).replace(/%/g, ".*");
		return new RegExp(`\\b${pattern}\\b`, "i").test(value);
	}
	const pattern = token
		.split("%")
		.map((part) => escapeRegExp(part).replace(/_/g, "."))
		.join(".*");
	return new RegExp(pattern, "i").test(value);
};

const columnMatches = (column: SearchColumn, token: string): boolean => {
	if (column.kind === "int") {
		return (
			/^\d+$/.test(token) &&
			column.value !== null &&
			column.value !== undefined &&
			column.value === Number(token)
		);
	}
	return column.value ? textMatches(column.value, token) : false;
};

/**
 * True when every token in the input matches at least one of the columns.
 * Blank input matches everything.
 */
export const matchesTokens = (
	input: string | null | undefined,
	columns: SearchColumn[]
): boolean =>
	tokenise(input).every((token) =>
		columns.some((column) => columnMatches(column, token))
	);

/** Compare two optional strings the way the census orders names (nulls first). */
export const compareText = (
	a: string | null | undefined,
	b: string | null | undefined
): number => {
	if (!a && !b) return 0;
	if (!a) return -1;
	if (!b) return 1;
	return a.localeCompare(b, "en-AU");
};
