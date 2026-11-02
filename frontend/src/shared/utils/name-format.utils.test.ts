import { describe, it, expect } from "vitest";
import { formatScientificName, scientificNameText } from "./name-format.utils";
import type { Name } from "@/shared/types";

const makeName = (overrides: Partial<Name>): Name => ({
	id: 1,
	full_name: "",
	rank: "species",
	family: null,
	genus: null,
	species: null,
	infraspecies: null,
	author: null,
	vernacular_name: null,
	is_current: true,
	is_naturalised: false,
	conservation_code: null,
	has_key: false,
	has_map: false,
	has_photo: false,
	parent_id: null,
	rank_id: 220,
	rank_name: "Species",
	name1: null,
	name2: null,
	rank3: null,
	name3: null,
	rank4: null,
	name4: null,
	naturalised_status: null,
	epbc_code: null,
	iucn_code: null,
	family_id: null,
	supra_code: null,
	informal: null,
	reference: null,
	published_year: null,
	...overrides,
});

describe("formatScientificName", () => {
	it("italicises genus + species and leaves the author plain", () => {
		const segments = formatScientificName(
			makeName({
				full_name: "Acacia acuminata Benth.",
				genus: "Acacia",
				species: "acuminata",
				author: "Benth.",
			})
		);
		expect(segments).toEqual([
			{ text: "Acacia acuminata", italic: true },
			{ text: " Benth.", italic: false },
		]);
	});

	it("includes the infraspecies epithet in the italic segment", () => {
		const segments = formatScientificName(
			makeName({
				rank: "infraspecies",
				genus: "Acacia",
				species: "acuminata",
				infraspecies: "burrowii",
				author: "Maslin",
			})
		);
		expect(segments[0]).toEqual({
			text: "Acacia acuminata burrowii",
			italic: true,
		});
	});

	it("italicises a bare genus name", () => {
		const segments = formatScientificName(
			makeName({ rank: "genus", full_name: "Acacia Mill.", author: "Mill." })
		);
		expect(segments[0]).toEqual({ text: "Acacia", italic: true });
		expect(segments[1]).toEqual({ text: " Mill.", italic: false });
	});

	it("does not italicise a family name", () => {
		const segments = formatScientificName(
			makeName({ rank: "family", full_name: "Fabaceae" })
		);
		expect(segments).toEqual([{ text: "Fabaceae", italic: false }]);
	});
});

describe("scientificNameText", () => {
	it("returns plain text without markup", () => {
		expect(
			scientificNameText(
				makeName({
					full_name: "Acacia acuminata Benth.",
					genus: "Acacia",
					species: "acuminata",
					author: "Benth.",
				})
			)
		).toBe("Acacia acuminata Benth.");
	});
});
