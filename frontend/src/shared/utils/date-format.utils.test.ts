import { describe, expect, it } from "vitest";
import {
	formatDateTimeWithZone,
	formatLongDate,
	formatLongDateTime,
	formatShortDate,
} from "./date-format.utils";

describe("formatLongDateTime", () => {
	it("formats in Perth time with the offset", () => {
		expect(formatLongDateTime("2025-10-01T12:00:00+08:00")).toBe(
			"12:00 pm on Wednesday, 1 October 2025 +08:00"
		);
	});

	it("converts other offsets to Perth time", () => {
		expect(formatLongDateTime("2025-12-12T01:25:00Z")).toBe(
			"9:25 am on Friday, 12 December 2025 +08:00"
		);
	});
});

describe("formatLongDate", () => {
	it("uses the Perth date", () => {
		expect(formatLongDate(new Date("2026-12-31T17:00:00Z"))).toBe(
			"1 January 2027"
		);
	});
});

describe("formatShortDate", () => {
	it("uses a short month name", () => {
		expect(formatShortDate("2027-01-01T00:00:00+08:00")).toBe("1 Jan 2027");
	});
});

describe("formatDateTimeWithZone", () => {
	it("formats in Perth time with the zone and offset", () => {
		expect(formatDateTimeWithZone("2025-12-12T01:25:00Z")).toBe(
			"12 December 2025 at 9:25 am AWST (+0800)"
		);
	});
});
