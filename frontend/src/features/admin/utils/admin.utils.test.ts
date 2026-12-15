import { describe, expect, it } from "vitest";
import { pendingTaskSchema } from "../schemas";
import { searchPrelude } from "./admin.utils";

describe("searchPrelude", () => {
	it.each([
		[1, "taplow", "There was 1 match for your search term"],
		[3, "taplow", "There were 3 matches for your search term"],
		[0, "jed taplow", "There were 0 matches for your search terms"],
	])("words %i matches for “%s”", (count, q, expected) => {
		expect(searchPrelude(count, q)).toBe(expected);
	});
});

describe("pendingTaskSchema", () => {
	it("needs a task", () => {
		expect(pendingTaskSchema.safeParse({ task: "" }).success).toBe(false);
	});

	it("accepts the original tasks only", () => {
		expect(pendingTaskSchema.safeParse({ task: "full-free" }).success).toBe(
			true
		);
		expect(pendingTaskSchema.safeParse({ task: "promote" }).success).toBe(
			false
		);
	});
});
