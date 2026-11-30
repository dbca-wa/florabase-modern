// Presentation helpers for the Nuytsia pages, following the original site's wording.
import type { NuytsiaIssue } from "@/shared/types";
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
/** Format an ISO date (yyyy-mm-dd) as "10 December 1970", or null when absent. */
export const formatIssueDate = (
	value: string | null | undefined
): string | null => {
	const match = value?.match(/^(\d{4})-(\d{2})-(\d{2})/);
	if (!match) return null;
	const month = MONTHS[Number(match[2]) - 1];
	if (!month) return null;
	return `${Number(match[3])} ${month} ${match[1]}`;
};
/** The four-digit year of an ISO date, or null. */
export const yearOf = (value: string | null | undefined): string | null =>
	value?.match(/^(\d{4})/)?.[1] ?? null;
/** A part label as readers see it: combined parts such as "1&2" read "1/2". */
export const displayPart = (part: string | null | undefined): string | null =>
	part ? part.replace(/&/g, "/") : null;
/** "Volume 37", or "Volume 1 Number 2" when the issue has a part. */
export const issueTitle = (
	issue: Pick<NuytsiaIssue, "volume" | "part">
): string => {
	const part = displayPart(issue.part);
	return `Volume ${issue.volume}${part ? ` Number ${part}` : ""}`;
};
/** The issue title followed by its publication date in brackets. */
export const issueBreadcrumbTitle = (
	issue: Pick<NuytsiaIssue, "volume" | "part" | "published_date">
): string => {
	const date = formatIssueDate(issue.published_date);
	return `${issueTitle(issue)}${date ? ` (${date})` : ""}`;
};
/** Author names as printed in references: upper case, surname first. */
export const referenceAuthors = (authors: string[]): string[] =>
	authors.map((name) => name.toUpperCase());
/** "A", "A AND B" or "A, B AND C" for the given reference names. */
export const joinAuthors = (names: string[]): string => {
	if (names.length < 2) return names.join("");
	return `${names.slice(0, -1).join(", ")} AND ${names[names.length - 1]}`;
};
/** A page range such as "3–155", or just the start page. */
export const pageRange = (
	start: number | null | undefined,
	end: number | null | undefined
): string | null => {
	if (start == null) return null;
	return end == null ? String(start) : `${start}–${end}`;
};
