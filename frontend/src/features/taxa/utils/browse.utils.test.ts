import { describe, it, expect } from "vitest";
import { names } from "@/mocks/fixtures/names";
import type { Name } from "@/shared/types";
import {
	buildLetterNav,
	hierarchyNav,
	specimenLink,
	toolbarButtons,
} from "./browse.utils";

const byId = (id: number): Name => {
	const name = names.find((n) => n.id === id);
	if (!name) throw new Error(`No fixture name ${id}`);
	return name;
};

describe("buildLetterNav", () => {
	const letters = ["A", "B", "C"];

	it("marks the current letter and links its neighbours", () => {
		const nav = buildLetterNav(letters, "b");
		expect(nav.previous).toBe("/browse/family/a");
		expect(nav.next).toBe("/browse/family/c");
		expect(nav.items.map((i) => [i.text, i.active])).toEqual([
			["A", false],
			["B", true],
			["C", false],
		]);
	});

	it("omits previous on the first letter and next on the last", () => {
		expect(buildLetterNav(letters, "a").previous).toBeNull();
		expect(buildLetterNav(letters, "c").next).toBeNull();
	});

	it("has no current letter or neighbours for an unknown letter", () => {
		const nav = buildLetterNav(letters, "q");
		expect(nav.previous).toBeNull();
		expect(nav.next).toBeNull();
		expect(nav.items.some((i) => i.active)).toBe(false);
	});
});

describe("hierarchyNav", () => {
	it("expands a family at the top of the tree to its genera", () => {
		const nav = hierarchyNav(byId(22735), { familyTop: true });
		expect(nav).toMatchObject({
			link: "/browse/family/22735",
			icon: "chevrons-right",
			variant: "primary",
		});
	});

	it("collapses an expanded family back to its letter", () => {
		const nav = hierarchyNav(byId(22735));
		expect(nav.link).toBe("/browse/family/z");
		expect(nav.icon).toBe("chevrons-down");
	});

	it("expands a genus to an advanced search", () => {
		const genus = names.find((n) => n.rank_name === "Genus" && n.is_current);
		if (!genus) throw new Error("No current genus in fixtures");
		const nav = hierarchyNav(genus, { genusTop: true });
		expect(nav.link).toBe(
			`/search/advanced?genus=${genus.name1?.toLowerCase()}`
		);
	});

	it("disables browsing below genus and for non-current names", () => {
		expect(hierarchyNav(byId(85)).link).toBeNull();
		expect(hierarchyNav(byId(140)).title).toBe(
			"Browsing is not available for non-current names"
		);
	});
});

describe("toolbarButtons", () => {
	it("links everything available for a current species with photos", () => {
		const buttons = toolbarButtons(byId(85));
		expect(buttons.map((b) => b.key)).toEqual([
			"status",
			"fixname",
			"current",
			"photo",
			"profile",
			"key",
			"specimen",
		]);
		const link = (key: string) => buttons.find((b) => b.key === key)?.link;
		expect(link("status")).toBeNull();
		expect(link("photo")).toBe("/browse/image/85");
		expect(link("profile")).toBe("/browse/profile/85");
		expect(link("specimen")).toBe(specimenLink(byId(85)));
	});

	it("links the conservation code help for a listed taxon", () => {
		const status = toolbarButtons(byId(1213))[0];
		expect(status.link).toBe("/help/conservation-codes");
		expect(status.title).toMatch(/has conservation code T$/);
	});

	it("marks alien taxa", () => {
		expect(toolbarButtons(byId(52667))[0].title).toMatch(
			/is alien to Western Australia$/
		);
	});

	it("disables the profile and photo of a non-current name", () => {
		const buttons = toolbarButtons(byId(140));
		expect(buttons.find((b) => b.key === "profile")?.link).toBeNull();
		expect(buttons.find((b) => b.key === "photo")?.link).toBeNull();
	});
});

describe("specimenLink", () => {
	it("searches WA specimens by the name parts", () => {
		expect(specimenLink(byId(85))).toBe(
			"/search/specimen?genus=macrozamia&species=riedlei&state=WA&type=all"
		);
	});
});
