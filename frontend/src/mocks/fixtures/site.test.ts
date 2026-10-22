import { describe, expect, it } from "vitest";
import { activeNotices } from "./site";

const titlesAt = (iso: string) =>
	activeNotices(new Date(iso)).map((n) => n.title);

describe("activeNotices", () => {
	it("shows a notice from 12 hours before it starts", () => {
		expect(titlesAt("2026-11-19T03:59:00+08:00")).not.toContain(
			"Database Upgrade Notice"
		);
		expect(titlesAt("2026-11-19T04:00:00+08:00")).toContain(
			"Database Upgrade Notice"
		);
	});

	it("keeps showing a notice for 2 hours after it ends", () => {
		expect(titlesAt("2026-11-23T16:59:00+08:00")).toContain(
			"Database Upgrade Notice"
		);
		expect(titlesAt("2026-11-23T17:00:00+08:00")).not.toContain(
			"Database Upgrade Notice"
		);
	});
});
