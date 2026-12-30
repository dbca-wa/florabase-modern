import { describe, expect, it } from "vitest";
import { formatCount } from "./number.utils";

describe("formatCount", () => {
	it("groups thousands with commas", () => {
		expect(formatCount(868298)).toBe("868,298");
		expect(formatCount(999)).toBe("999");
	});

	it("shows nothing while the count is unknown", () => {
		expect(formatCount(undefined)).toBe("");
	});
});
