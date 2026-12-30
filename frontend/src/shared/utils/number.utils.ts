/** A count with thousands separators, or nothing while the count is unknown. */
export const formatCount = (value: number | undefined): string =>
	value === undefined ? "" : value.toLocaleString("en-AU");
