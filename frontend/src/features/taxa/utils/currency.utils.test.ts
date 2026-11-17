import { describe, expect, it } from "vitest";
import type { Name, XRef } from "@/shared/types";
import {
	backwardLink,
	currencyStatement,
	forwardLink,
	hasForwardReference,
	showNameComment,
} from "./currency.utils";

const named = (id: number, is_current: boolean) => ({ id, is_current }) as Name;

const xref = (oldId: number, newId: number | null): XRef => ({
	id: 1,
	xref_type: "TSY",
	comments: null,
	old_name: named(oldId, false),
	new_name: newId ? named(newId, true) : null,
});

describe("currency links", () => {
	it("goes forward from the old name and backward from the new one", () => {
		const x = xref(1, 2);
		expect(forwardLink(x, 1)).toBe("/search/current/2");
		expect(backwardLink(x, 1)).toBeNull();
		expect(backwardLink(x, 2)).toBe("/search/current/1");
		expect(forwardLink(x, 2)).toBeNull();
	});

	it("has no forward link when there is no new name", () => {
		expect(forwardLink(xref(1, null), 1)).toBeNull();
	});
});

describe("showNameComment", () => {
	const old = named(1, false);
	it("shows the note for a non-current name with no forward reference", () => {
		expect(showNameComment(old, "Note", [])).toBe(true);
		expect(showNameComment(old, "Note", [xref(3, 1)])).toBe(true);
	});

	it("hides it for a current name, a blank note or a forward reference", () => {
		expect(showNameComment(named(1, true), "Note", [])).toBe(false);
		expect(showNameComment(old, "  ", [])).toBe(false);
		expect(showNameComment(old, "Note", [xref(1, 2)])).toBe(false);
		expect(hasForwardReference([xref(1, 2)], 1)).toBe(true);
	});
});

describe("currencyStatement", () => {
	it("describes currency and whether there is more to read", () => {
		expect(currencyStatement(true, false)).toEqual({
			status: "current",
			followUp: "There are no further references for this name.",
		});
		expect(currencyStatement(false, true).status).toBe("not current");
	});
});
