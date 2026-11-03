import { describe, it, expect } from "vitest";
import { censusNameText, formatCensusName } from "./census-name.utils";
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

describe("formatCensusName", () => {
	it("sets a family in bold with a plain author", () => {
		const segments = formatCensusName(
			makeName({
				rank_name: "Family",
				name1: "Zamiaceae",
				author: "Horan.",
			})
		);
		expect(segments).toEqual([
			{ text: "Zamiaceae", italic: false, bold: true },
			{ text: " Horan.", italic: false },
		]);
	});

	it("sets a genus in bold italics", () => {
		const segments = formatCensusName(
			makeName({ rank_name: "Genus", name1: "Macrozamia", author: "Miq." })
		);
		expect(segments[0]).toEqual({
			text: "Macrozamia",
			italic: true,
			bold: true,
		});
	});

	it("italicises both parts of a species and leaves the author plain", () => {
		const segments = formatCensusName(
			makeName({
				name1: "Macrozamia",
				name2: "riedlei",
				author: "(Gaudich.) C.A.Gardner",
			})
		);
		expect(segments.filter((s) => s.italic).map((s) => s.text)).toEqual([
			"Macrozamia",
			"riedlei",
		]);
		expect(segments.map((s) => s.text).join("")).toBe(
			"Macrozamia riedlei (Gaudich.) C.A.Gardner"
		);
	});

	it("places the rank marker and the author of a variety", () => {
		const text = censusNameText(
			makeName({
				rank_name: "Variety",
				rank_id: 240,
				name1: "Aloe",
				name2: "ciliaris",
				rank3: "var.",
				name3: "redacta",
				author: "S.Carter",
			})
		);
		expect(text).toBe("Aloe ciliaris var. redacta S.Carter");
	});

	it("puts the author before the marker of an autonym", () => {
		const text = censusNameText(
			makeName({
				rank_name: "Variety",
				rank_id: 240,
				name1: "Aloe",
				name2: "ciliaris",
				rank3: "var.",
				name3: "ciliaris",
				author: "Haw.",
			})
		);
		expect(text).toBe("Aloe ciliaris Haw. var. ciliaris");
	});

	it("keeps informal names plain and appends the phrase in lower case", () => {
		const segments = formatCensusName(
			makeName({
				name1: "Acacia",
				name2: "sp. Example Hill (A.B. Tester 1)",
				informal: "MS",
			})
		);
		expect(segments[0]).toEqual({ text: "Acacia", italic: true });
		expect(segments[1].italic).toBe(false);
		expect(
			censusNameText(
				makeName({ name1: "Acacia", name2: "sp.", informal: "MS" })
			)
		).toBe("Acacia sp. ms");
	});

	it("renders hybrid markers as a multiplication sign", () => {
		const text = censusNameText(
			makeName({ name1: "Eucalyptus", name2: "x rhodantha" })
		);
		expect(text).toBe("Eucalyptus \u00d7rhodantha");
		const infix = censusNameText(
			makeName({ name1: "Eucalyptus", name2: "alpha x beta" })
		);
		expect(infix).toBe("Eucalyptus alpha \u00d7 beta");
	});

	it("leaves higher ranks plain", () => {
		const segments = formatCensusName(
			makeName({ rank_name: "Order", name1: "Cycadales", author: "Pers." })
		);
		expect(segments).toEqual([{ text: "Cycadales Pers.", italic: false }]);
	});
});
