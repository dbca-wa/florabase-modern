import type { Specimen } from "@/shared/types";

/**
 * A specimen as held by the mock store: the precise coordinates plus the
 * rounded pair shown to viewers without full specimen access.
 */
export interface SpecimenRecord extends Specimen {
	latitude_obfuscated: number | null;
	longitude_obfuscated: number | null;
}
