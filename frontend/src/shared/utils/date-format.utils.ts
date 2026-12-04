/** The Herbarium's time zone, used for every date and time shown on the site. */
export const SITE_TIME_ZONE = "Australia/Perth";

const part = (
	parts: Intl.DateTimeFormatPart[],
	type: Intl.DateTimeFormatPartTypes
) => parts.find((p) => p.type === type)?.value ?? "";

/**
 * Formats a moment as "12:00 pm on Wednesday, 1 October 2025 +08:00", in the
 * site's time zone.
 */
export const formatLongDateTime = (iso: string): string => {
	const date = new Date(iso);
	const parts = new Intl.DateTimeFormat("en-AU", {
		timeZone: SITE_TIME_ZONE,
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit",
		hour12: true,
		timeZoneName: "longOffset",
	}).formatToParts(date);
	const time = `${part(parts, "hour")}:${part(parts, "minute")} ${part(parts, "dayPeriod").toLowerCase()}`;
	const offset = part(parts, "timeZoneName").replace("GMT", "") || "+00:00";
	return `${time} on ${part(parts, "weekday")}, ${part(parts, "day")} ${part(parts, "month")} ${part(parts, "year")} ${offset}`;
};

/** Formats a date as "1 January 2027", in the site's time zone. */
export const formatLongDate = (date: Date): string =>
	new Intl.DateTimeFormat("en-AU", {
		timeZone: SITE_TIME_ZONE,
		day: "numeric",
		month: "long",
		year: "numeric",
	}).format(date);

/** Formats a moment as "1 Jan 2027", in the site's time zone. */
export const formatShortDate = (iso: string): string =>
	new Intl.DateTimeFormat("en-AU", {
		timeZone: SITE_TIME_ZONE,
		day: "numeric",
		month: "short",
		year: "numeric",
	}).format(new Date(iso));

/** Formats a moment as "1 January 2027 at 9:25 am AWST (+0800)", in the site's time zone. */
export const formatDateTimeWithZone = (iso: string): string => {
	const parts = new Intl.DateTimeFormat("en-AU", {
		timeZone: SITE_TIME_ZONE,
		day: "numeric",
		month: "long",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit",
		hour12: true,
		timeZoneName: "longOffset",
	}).formatToParts(new Date(iso));
	const time = `${part(parts, "hour")}:${part(parts, "minute")} ${part(parts, "dayPeriod").toLowerCase()}`;
	const offset = (
		part(parts, "timeZoneName").replace("GMT", "") || "+00:00"
	).replace(":", "");
	return `${part(parts, "day")} ${part(parts, "month")} ${part(parts, "year")} at ${time} AWST (${offset})`;
};
