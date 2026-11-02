import { describe, it, expect } from "vitest";
import { resolveCoordinates } from "./specimen.utils";
import type { Specimen } from "@/shared/types";

const specimen = (
	sensitivity: Specimen["sensitivity"],
	lat: number | null = -31.95,
	lng: number | null = 115.86
): Specimen => ({
	id: 1,
	name_id: 1,
	name: "Test",
	collector: null,
	collector_number: null,
	gathering_date: null,
	locality: null,
	latitude: lat,
	longitude: lng,
	sensitivity,
	type_status: null,
	project_code: null,
	record_basis: null,
	higher_taxon: null,
	gathering_date_end: null,
	text_gathering_date: null,
	near_named_place: null,
	state: null,
	country_name: null,
	vegetation: null,
	biotope_text: null,
	frequency: null,
	notes: null,
	datum: null,
	conservation_code: null,
	is_alien: false,
	can_see_detailed_locality: true,
	identifier: null,
	identification_date: null,
	acquired_from: null,
	duplicates_distributed_to: null,
});

describe("resolveCoordinates", () => {
	it("shows precise coordinates for public specimens regardless of access", () => {
		const result = resolveCoordinates(specimen("public"), false);
		expect(result.restricted).toBe(false);
		expect(result.latitude).toBe(-31.95);
		expect(result.longitude).toBe(115.86);
	});

	it("shows precise coordinates for restricted specimens with full access", () => {
		const result = resolveCoordinates(specimen("restricted"), true);
		expect(result.restricted).toBe(false);
		expect(result.latitude).toBe(-31.95);
	});

	it("reduces precision for restricted specimens without full access", () => {
		const result = resolveCoordinates(specimen("restricted"), false);
		expect(result.restricted).toBe(true);
		expect(result.latitude).toBe(-31.9);
		expect(result.longitude).toBe(115.9);
	});

	it("handles missing coordinates", () => {
		const result = resolveCoordinates(specimen("public", null, null), false);
		expect(result.visible).toBe(false);
	});
});
