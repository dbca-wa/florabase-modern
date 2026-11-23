import type { Specimen } from "@/shared/types";

/** The barcode printed on a herbarium sheet: PERTH and the eight-digit sheet number. */
export const specimenBarcode = (id: number): string =>
	`PERTH ${String(id).padStart(8, "0")}`;

const formatDate = (iso: string): string =>
	new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-AU", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});

/** The collection date, or date range, or the text recorded on the label. */
export const collectionDate = (specimen: Specimen): string | null => {
	if (specimen.gathering_date) {
		const start = formatDate(specimen.gathering_date);
		return specimen.gathering_date_end
			? `${start}–${formatDate(specimen.gathering_date_end)}`
			: start;
	}
	return specimen.text_gathering_date;
};

/** A date the sheet was identified, formatted in long form. */
export const identificationDate = (specimen: Specimen): string | null =>
	specimen.identification_date
		? formatDate(specimen.identification_date)
		: null;

/** A coordinate in degrees, minutes and seconds with its hemisphere. */
export const formatDms = (
	value: number,
	hemispheres: [positive: string, negative: string]
): string => {
	const absolute = Math.abs(value);
	let degrees = Math.floor(absolute);
	let minutes = Math.floor((absolute - degrees) * 60);
	let seconds = Math.round(((absolute - degrees) * 60 - minutes) * 600) / 10;
	if (seconds >= 60) {
		seconds = 0;
		minutes += 1;
	}
	if (minutes >= 60) {
		minutes = 0;
		degrees += 1;
	}
	return `${degrees}° ${minutes}′ ${seconds.toFixed(1)}″ ${hemispheres[value >= 0 ? 0 : 1]}`;
};

/** A coordinate pair in decimal degrees to three places. */
export const formatDecimalCoordinate = (lat: number, lng: number): string =>
	`${lat.toFixed(3)}°, ${lng.toFixed(3)}°`;

/** A link that shows the location on a map. */
export const mapLink = (lat: number, lng: number): string =>
	`https://maps.google.com/?q=${lat},${lng}`;

const ROLES: Record<string, string> = {
	"cit.": "Cited by",
	"conf.": "Confirmavit",
	"det.": "Determinavit",
	"upg.": "Name revised",
	"tss.": "Temporary Sorting Slip",
};

/** The identifier's role as a heading, with a colon when an identifier follows. */
export const identifierRole = (
	role: string | null,
	hasIdentifier: boolean
): string => {
	const label = (role && ROLES[role]) || "Unknown role";
	return role !== "tss." && hasIdentifier ? `${label}:` : label;
};
