import type { Specimen } from "@/shared/types";

export interface DisplayCoordinates {
	visible: boolean;
	latitude: number | null;
	longitude: number | null;
	/** True when coordinates were withheld or reduced for a sensitive taxon. */
	restricted: boolean;
}

// Number of decimal places retained when reducing precision for sensitive taxa
// without full access (roughly 10 km).
const REDUCED_PRECISION = 1;

const round = (value: number, places: number): number => {
	const factor = 10 ** places;
	return Math.round(value * factor) / factor;
};

/**
 * Decide how a specimen's coordinates may be shown.
 *
 * Public specimens always show precise coordinates. Restricted (sensitive)
 * specimens show precise coordinates only to users with full specimen access;
 * otherwise the coordinates are reduced to low precision so the location is
 * obscured.
 */
export const resolveCoordinates = (
	specimen: Specimen,
	hasFullAccess: boolean
): DisplayCoordinates => {
	if (specimen.sensitivity === "public" || hasFullAccess) {
		return {
			visible: specimen.latitude !== null && specimen.longitude !== null,
			latitude: specimen.latitude,
			longitude: specimen.longitude,
			restricted: false,
		};
	}

	return {
		visible: specimen.latitude !== null && specimen.longitude !== null,
		latitude:
			specimen.latitude === null
				? null
				: round(specimen.latitude, REDUCED_PRECISION),
		longitude:
			specimen.longitude === null
				? null
				: round(specimen.longitude, REDUCED_PRECISION),
		restricted: true,
	};
};
