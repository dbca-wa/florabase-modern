import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import type {
	CodeOption,
	Description,
	Name,
	NameChildren,
	NameCurrency,
	NameKeys,
	NamePhotos,
	NameSearchParams,
	NameSearchResponse,
	TaxonProfile,
	XRef,
} from "@/shared/types";
import {
	descriptions,
	distributions,
	keys,
	names,
	photos,
	specimenRecords,
	weedNotes,
	compilerFor,
	xrefRows,
} from "../fixtures";
import {
	detailError,
	invalidPage,
	notFound,
	pageInRange,
	paginate,
	readPageParams,
} from "../helpers";
import { compareText, int, matchesTokens, text } from "../search";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

const nameById = new Map(names.map((name) => [name.id, name]));
// Position in the fixture array is the position in the taxonomic tree.
const treeOrder = new Map(names.map((name, index) => [name.id, index]));

export const CONSERVATION_CODE_OPTIONS: CodeOption[] = [
	{ code: "*", label: "any" },
	{ code: "T", label: "Threatened" },
	{ code: "X", label: "Presumed Extinct" },
	{ code: "1", label: "Priority One" },
	{ code: "2", label: "Priority Two" },
	{ code: "3", label: "Priority Three" },
	{ code: "4", label: "Priority Four" },
];

export const SUPRA_CODE_OPTIONS: CodeOption[] = [
	{ code: "ALGA", label: "Algae" },
	{ code: "DICOT", label: "Dicots" },
	{ code: "FERN", label: "Ferns" },
	{ code: "FUNGUS", label: "Fungi" },
	{ code: "GYMNO", label: "Gymnosperms" },
	{ code: "LICHEN", label: "Lichens" },
	{ code: "LIVERWORT", label: "Liverworts" },
	{ code: "MONOCOT", label: "Monocots" },
	{ code: "MOSS", label: "Mosses" },
	{ code: "SLIMEMOULD", label: "Slime Moulds" },
];

const BEARD_PROVINCES: [string, CodeOption][] = [
	[
		"BEARD_ER",
		{ code: "BEARD_ER", label: "Eremaean Province", group: "BEARD" },
	],
	["BEARD_N", { code: "BEARD_N", label: "Northern Province", group: "BEARD" }],
	[
		"BEARD_SW",
		{ code: "BEARD_SW", label: "South-West Province", group: "BEARD" },
	],
];

/** Census codes are stored as "1" to "4"; the contract exposes "P1" to "P4". */
const toCensusCode = (name: Name): string | null =>
	name.conservation_code ? name.conservation_code.replace("P", "") : null;

/** Names in census display order: family, genus, species, infraspecies, author. */
export const sortNames = (items: Name[]): Name[] =>
	[...items].sort(
		(a, b) =>
			compareText(a.family ?? a.name1, b.family ?? b.name1) ||
			compareText(a.name1, b.name1) ||
			compareText(a.name2, b.name2) ||
			compareText(a.name3, b.name3) ||
			compareText(a.name4, b.name4) ||
			compareText(a.rank3, b.rank3) ||
			compareText(a.rank4, b.rank4) ||
			compareText(a.author, b.author)
	);

const ancestorsOf = (name: Name): Name[] => {
	const chain: Name[] = [];
	let parent = name.parent_id ? nameById.get(name.parent_id) : undefined;
	while (parent) {
		chain.unshift(parent);
		parent = parent.parent_id ? nameById.get(parent.parent_id) : undefined;
	}
	return chain;
};

export const descendantIds = (id: number): number[] => {
	const found = [id];
	for (const name of names) {
		if (name.id !== id && ancestorsOf(name).some((a) => a.id === id)) {
			found.push(name.id);
		}
	}
	return found;
};

const quickSearch = (q: string): Name[] =>
	names.filter((name) =>
		matchesTokens(q, [
			int(name.id),
			text(name.family),
			text(name.name1),
			text(name.name2),
			text(name.rank3),
			text(name.name3),
			text(name.rank4),
			text(name.name4),
			text(name.author),
			text(name.vernacular_name),
		])
	);

const splitList = (value: string | null): string[] =>
	value ? value.split(",").filter(Boolean) : [];

/** Advanced search: each supplied field narrows the result. */
const advancedSearch = (params: URLSearchParams): Name[] => {
	const get = (key: keyof NameSearchParams) => params.get(key);
	const descriptionOf = (id: number) =>
		descriptions.find((d) => d.name_id === id);
	const areaCodes = splitList(get("features"));
	const union = get("op") !== "intersection";
	return names.filter((name) => {
		const d = descriptionOf(name.id);
		const checks: boolean[] = [
			matchesTokens(get("author"), [text(name.author)]),
			matchesTokens(get("family"), [text(name.family)]),
			matchesTokens(get("genus"), [text(name.name1)]),
			matchesTokens(get("species"), [text(name.name2)]),
			matchesTokens(get("infraspecies"), [text(name.name3), text(name.name4)]),
			matchesTokens(get("informal"), [text(name.informal)]),
			matchesTokens(get("name_id"), [int(name.id)]),
			matchesTokens(get("reference"), [text(name.reference)]),
			matchesTokens(get("vernacular"), [text(name.vernacular_name)]),
			matchesTokens(get("flower_colour"), [text(d?.flower_colour)]),
			matchesTokens(get("habit"), [text(d?.habit)]),
			matchesTokens(get("habitat"), [text(d?.habitat)]),
			matchesTokens(get("soil_type"), [text(d?.soil_type)]),
		];
		const code = get("conservation_code");
		if (code) {
			checks.push(
				code === "*" || code === "any"
					? name.conservation_code !== null
					: toCensusCode(name) === code
			);
		}
		const month = Number(get("phenology"));
		if (month >= 1 && month <= 12) {
			const monthName = new Date(2000, month - 1, 1).toLocaleString("en-AU", {
				month: "long",
			});
			checks.push(d?.phenology_full?.includes(monthName) ?? false);
		}
		const current = get("is_current")?.toLowerCase();
		if (current === "yes") checks.push(name.is_current);
		if (current === "no") checks.push(!name.is_current);
		const origins = splitList(get("origin")).map((o) => o.toUpperCase());
		if (origins.length > 0) {
			checks.push(origins.includes(name.naturalised_status ?? ""));
		}
		const photo = get("photo_exists")?.toLowerCase();
		if (photo === "yes") checks.push(name.has_photo);
		if (photo === "no") checks.push(!name.has_photo);
		const supra = get("supra_code");
		if (supra === "ANGIO") {
			checks.push(name.supra_code === "DICOT" || name.supra_code === "MONOCOT");
		} else if (supra) {
			checks.push(name.supra_code === supra);
		}
		if (areaCodes.length > 0) {
			const own = distributions
				.filter((a) => a.name_id === name.id)
				.map((a) => `${a.layer_code}_${a.area_code}`);
			checks.push(
				union
					? areaCodes.some((c) => own.includes(c))
					: areaCodes.every((c) => own.includes(c))
			);
		}
		return checks.every(Boolean);
	});
};

/** Family and genus names above the names on a page, for the result headings. */
const parentsOf = (page: Name[]): Name[] => {
	const seen = new Map<number, Name>();
	for (const name of page) {
		for (const ancestor of ancestorsOf(name)) {
			if (ancestor.rank_id >= 140 && ancestor.rank_id <= 180) {
				seen.set(ancestor.id, ancestor);
			}
		}
	}
	return [...seen.values()].sort(
		(a, b) => (treeOrder.get(a.id) ?? 0) - (treeOrder.get(b.id) ?? 0)
	);
};

const crossReferencesFor = (id: number): XRef[] =>
	xrefRows
		.filter((x) => x.old_name_id === id || x.new_name_id === id)
		.flatMap((x) => {
			const old_name = nameById.get(x.old_name_id);
			if (!old_name) return [];
			return [
				{
					id: x.id,
					xref_type: x.xref_type,
					comments: x.comments,
					old_name,
					new_name: x.new_name_id
						? (nameById.get(x.new_name_id) ?? null)
						: null,
				},
			];
		});

// The sample leaves out who compiled each description, so the short
// description is credited to one made-up compiler and the scientific
// description to an invented compiler chosen by name id.
const describedBy = (description: Description | undefined) =>
	description
		? {
				...description,
				updated_by: "Jed Taplow",
				updated_on: "2001-03-15",
				...compilerFor(description.name_id),
			}
		: null;

export const namesHandlers = [
	http.get(url(ENDPOINTS.NAMES.SEARCH), ({ request }) => {
		const requestUrl = new URL(request.url);
		const { searchParams } = requestUrl;
		const { page, pageSize } = readPageParams(requestUrl);
		const q = searchParams.get("q") ?? searchParams.get("search");
		const found = sortNames(q ? quickSearch(q) : advancedSearch(searchParams));
		if (!pageInRange(found.length, page, pageSize)) return invalidPage();
		const envelope = paginate(found, page, pageSize);
		const body: NameSearchResponse = {
			...envelope,
			parents: parentsOf(envelope.results),
		};
		return HttpResponse.json(body);
	}),

	http.get(url(ENDPOINTS.NAMES.CURRENT), ({ request }) => {
		const requestUrl = new URL(request.url);
		const { page, pageSize } = readPageParams(requestUrl);
		const current = sortNames(names.filter((name) => name.is_current));
		if (!pageInRange(current.length, page, pageSize)) return invalidPage();
		return HttpResponse.json(paginate(current, page, pageSize));
	}),

	// The full census has families for every letter, so the navigation lists
	// them all even though the sample covers only some.
	http.get(url(ENDPOINTS.NAMES.FAMILY_LETTERS), () =>
		HttpResponse.json([..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"])
	),

	http.get(url(ENDPOINTS.NAMES.FAMILIES), ({ request }) => {
		const letter = new URL(request.url).searchParams.get("letter") ?? "a";
		if (!/^[A-Za-z]$/.test(letter)) {
			return detailError("letter must be a single letter.", 400);
		}
		const families = names.filter(
			(name) =>
				name.rank_id === 140 &&
				name.family?.toLowerCase().startsWith(letter.toLowerCase())
		);
		return HttpResponse.json(sortNames(families));
	}),

	http.get(url(ENDPOINTS.NAMES.CONSERVATION_CODES), () =>
		HttpResponse.json(CONSERVATION_CODE_OPTIONS)
	),
	http.get(url(ENDPOINTS.NAMES.SUPRA_CODES), () =>
		HttpResponse.json(SUPRA_CODE_OPTIONS)
	),
	http.get(url(ENDPOINTS.NAMES.AREAS), () => {
		const unique = new Map<string, CodeOption>(BEARD_PROVINCES);
		for (const area of distributions) {
			const code = `${area.layer_code}_${area.area_code}`;
			unique.set(code, {
				code,
				label: area.area_name,
				group: area.layer_code,
			});
		}
		return HttpResponse.json(
			[...unique.values()].sort((a, b) => a.label.localeCompare(b.label))
		);
	}),

	http.get(url("/names/:id/children"), ({ params }) => {
		const name = nameById.get(Number(params.id));
		if (!name) return notFound("Name");
		const children = sortNames(names.filter((n) => n.parent_id === name.id));
		const body: NameChildren = { name, children };
		return HttpResponse.json(body);
	}),

	http.get(url("/names/:id/currency"), ({ params }) => {
		const name = nameById.get(Number(params.id));
		if (!name) return notFound("Name");
		const body: NameCurrency = {
			name,
			comments: null,
			cross_references: crossReferencesFor(name.id),
		};
		return HttpResponse.json(body);
	}),

	http.get(url("/names/:id/photos"), ({ params }) => {
		const name = nameById.get(Number(params.id));
		if (!name) return notFound("Name");
		const body: NamePhotos = {
			name,
			photos: photos.filter((p) => p.name_id === name.id),
		};
		return HttpResponse.json(body);
	}),

	http.get(url("/names/:id/keys"), ({ params }) => {
		const name = nameById.get(Number(params.id));
		if (!name) return notFound("Name");
		// The sample leaves out who compiled each key, so made-up names stand in.
		const own = keys
			.filter((k) => k.name_id === name.id)
			.map((k) => ({ ...k, compiler: "J. Taplow, I. Marlowe, O. Quincey" }));
		if (own.length === 0) return notFound("Keys");
		const body: NameKeys = { name, keys: own };
		return HttpResponse.json(body);
	}),

	http.get(url("/names/:id/profile"), ({ params }) => {
		const id = Number(params.id);
		const name = nameById.get(id);
		if (!name) return notFound("Name");
		const weedNote = weedNotes.find((n) => n.name_id === id);
		const profile: TaxonProfile = {
			name,
			description: describedBy(descriptions.find((d) => d.name_id === id)),
			distribution: distributions.filter((d) => d.name_id === id),
			specimen_count: specimenRecords.filter((s) => s.name_id === id).length,
			breadcrumbs: ancestorsOf(name),
			photos: photos.filter((p) => p.name_id === id),
			keys: keys.filter((k) => k.name_id === id),
			cross_references: crossReferencesFor(id),
			weed_note: weedNote?.content ?? null,
			weed_note_compiler: weedNote ? compilerFor(id).compiler : null,
			weed_note_modified_on: weedNote ? compilerFor(id).modified_on : null,
		};
		return HttpResponse.json(profile);
	}),

	http.get(url("/names/:id"), ({ params }) => {
		const name = nameById.get(Number(params.id));
		if (!name) return notFound("Name");
		return HttpResponse.json(name);
	}),
];
