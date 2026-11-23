import { describe, expect, it } from "vitest";
import type { Specimen } from "@/shared/types";
import {
	collectionDate,
	formatDecimalCoordinate,
	formatDms,
	identifierRole,
	mapLink,
	specimenBarcode,
} from "./specimen-display.utils";
import {
	isEmptySpecimenSearch,
	specimenPageFromParams,
	specimenSearchDefaults,
	specimenSummary,
	toSpecimenSearchParams,
} from "../schemas/specimen-search.schema";

describe("specimen display", () => {
	it("pads the sheet number into a barcode", () => {
		expect(specimenBarcode(3119904)).toBe("PERTH 03119904");
	});

	it("formats dates and ranges in long form", () => {
		const base = {
			gathering_date: "1902-04-18",
			gathering_date_end: null,
			text_gathering_date: "18 Apr 1902",
		} as Specimen;
		expect(collectionDate(base)).toBe("18 April 1902");
		expect(collectionDate({ ...base, gathering_date_end: "1902-04-20" })).toBe(
			"18 April 1902–20 April 1902"
		);
		expect(collectionDate({ ...base, gathering_date: null })).toBe(
			"18 Apr 1902"
		);
	});

	it("formats coordinates in decimal and DMS", () => {
		expect(formatDecimalCoordinate(-31.68333333, 116.18333333)).toBe(
			"-31.683°, 116.183°"
		);
		expect(formatDms(-31.68333333, ["N", "S"])).toBe("31° 41′ 0.0″ S");
		expect(formatDms(116.5, ["E", "W"])).toBe("116° 30′ 0.0″ E");
		expect(mapLink(-31.5, 116.25)).toBe(
			"https://maps.google.com/?q=-31.5,116.25"
		);
	});

	it("words the identifier's role", () => {
		expect(identifierRole("det.", true)).toBe("Determinavit:");
		expect(identifierRole("det.", false)).toBe("Determinavit");
		expect(identifierRole("tss.", true)).toBe("Temporary Sorting Slip");
		expect(identifierRole(null, false)).toBe("Unknown role");
	});
});

describe("specimen search query", () => {
	it("ignores the state and report type when judging emptiness", () => {
		expect(isEmptySpecimenSearch(specimenSearchDefaults)).toBe(true);
		expect(
			isEmptySpecimenSearch({ ...specimenSearchDefaults, genus: "acacia" })
		).toBe(false);
	});

	it("maps the form's names to the endpoint's", () => {
		expect(
			toSpecimenSearchParams(
				{
					...specimenSearchDefaults,
					infrasp: "humilis",
					collno: "12",
					sheetno: "99",
					origin: "CANB",
				},
				2,
				20
			)
		).toEqual({
			page: 2,
			page_size: 20,
			infraspecies: "humilis",
			collector_number: "12",
			specimen_id: "99",
			acquired_from: "CANB",
			state: "WA",
		});
	});

	it("lists the terms searched", () => {
		expect(
			specimenSummary({
				...specimenSearchDefaults,
				genus: "acacia",
				collno: "7",
			})
		).toBe("Genus:acacia Collector’s Number:7 State:WA");
	});

	it("accepts pages up to the limit only", () => {
		expect(specimenPageFromParams(new URLSearchParams("page=500000"))).toBe(
			500000
		);
		expect(
			specimenPageFromParams(new URLSearchParams("page=500001"))
		).toBeNull();
		expect(specimenPageFromParams(new URLSearchParams("page=0"))).toBeNull();
	});
});
