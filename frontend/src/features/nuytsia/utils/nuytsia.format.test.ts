import { describe, expect, it } from "vitest";
import {
	displayPart,
	formatIssueDate,
	issueBreadcrumbTitle,
	issueTitle,
	joinAuthors,
	pageRange,
	referenceAuthors,
	yearOf,
} from "./nuytsia.format";
describe("nuytsia.format", () => {
	it("formats ISO dates without a time zone shift", () => {
		expect(formatIssueDate("1970-12-10")).toBe("10 December 1970");
		expect(formatIssueDate("2026-03-06T00:00:00Z")).toBe("6 March 2026");
		expect(formatIssueDate(null)).toBeNull();
		expect(formatIssueDate("not a date")).toBeNull();
	});
	it("reads the year of a date", () => {
		expect(yearOf("1975-03-27")).toBe("1975");
		expect(yearOf(undefined)).toBeNull();
	});
	it("shows combined parts with a slash", () => {
		expect(displayPart("1&2")).toBe("1/2");
		expect(displayPart("3")).toBe("3");
		expect(displayPart(null)).toBeNull();
	});
	it("titles issues with and without a part", () => {
		expect(issueTitle({ volume: 1, part: "2" })).toBe("Volume 1 Number 2");
		expect(issueTitle({ volume: 37, part: null })).toBe("Volume 37");
		expect(
			issueBreadcrumbTitle({
				volume: 1,
				part: "1",
				published_date: "1970-12-10",
			})
		).toBe("Volume 1 Number 1 (10 December 1970)");
	});
	it("joins upper-case author names the way references print them", () => {
		expect(referenceAuthors(["Dunmore, A."])).toEqual(["DUNMORE, A."]);
		expect(joinAuthors(["A", "B"])).toBe("A AND B");
		expect(joinAuthors(["A", "B", "C"])).toBe("A, B AND C");
		expect(joinAuthors(["A"])).toBe("A");
		expect(joinAuthors([])).toBe("");
	});
	it("formats page ranges", () => {
		expect(pageRange(3, 155)).toBe("3–155");
		expect(pageRange(3, null)).toBe("3");
		expect(pageRange(null, 5)).toBeNull();
	});
});
