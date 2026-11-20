import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import type { MapPoint, Specimen } from "@/shared/types";
import { names } from "../fixtures/names";
import { specimenRecords } from "../fixtures/specimens";
import type { SpecimenRecord } from "../fixtures/types";
import {
	invalidPage,
	notFound,
	pageInRange,
	paginate,
	readPageParams,
	requireRole,
} from "../helpers";
import { currentMockUser } from "./auth.handlers";
import { descendantIds } from "./names.handlers";
import { compareText, int, matchesTokens, text } from "../search";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

const nameById = new Map(names.map((name) => [name.id, name]));

const hasFullAccess = () => currentMockUser()?.roles.includes("specimen");

/**
 * Shape a record for the signed-in viewer. Full access sees everything. Basic
 * access sees locality and coordinates only for taxa without a conservation
 * code; otherwise just the nearest named place.
 */
const viewOf = (record: SpecimenRecord): Specimen => {
	const {
		latitude_obfuscated: _lat,
		longitude_obfuscated: _lng,
		...specimen
	} = record;
	void _lat;
	void _lng;
	const detailed = hasFullAccess() || record.conservation_code === null;
	// The sample omits how each sheet was identified, so each counts as a determination.
	specimen.identifier_role ??= "det.";
	if (detailed) return { ...specimen, can_see_detailed_locality: true };
	return {
		...specimen,
		locality: null,
		latitude: null,
		longitude: null,
		datum: null,
		can_see_detailed_locality: false,
	};
};

/** Coordinates for map display: precise for full access, otherwise rounded. */
const mapCoordinates = (record: SpecimenRecord) =>
	hasFullAccess()
		? { lat: record.latitude, lng: record.longitude }
		: { lat: record.latitude_obfuscated, lng: record.longitude_obfuscated };

const searchRecords = (params: URLSearchParams): SpecimenRecord[] => {
	const get = (key: string) => params.get(key);
	return specimenRecords
		.filter((s) => {
			const name = s.name_id ? nameById.get(s.name_id) : undefined;
			return (
				matchesTokens(get("genus"), [text(name?.name1)]) &&
				matchesTokens(get("species"), [text(name?.name2)]) &&
				matchesTokens(get("infraspecies"), [
					text(name?.name3),
					text(name?.name4),
				]) &&
				matchesTokens(get("collector"), [text(s.collector)]) &&
				matchesTokens(get("collector_number"), [text(s.collector_number)]) &&
				matchesTokens(get("specimen_id"), [int(s.id)]) &&
				matchesTokens(get("locality"), [text(s.locality)]) &&
				matchesTokens(get("state"), [text(s.state)]) &&
				matchesTokens(get("acquired_from"), [text(s.acquired_from)]) &&
				matchesTokens(get("duplicates_to"), [
					text(s.duplicates_distributed_to),
				]) &&
				matchesTokens(get("name_id"), [text(String(s.name_id ?? ""))])
			);
		})
		.sort((a, b) => {
			const an = a.name_id ? nameById.get(a.name_id) : undefined;
			const bn = b.name_id ? nameById.get(b.name_id) : undefined;
			return (
				compareText(an?.name1, bn?.name1) ||
				compareText(an?.name2, bn?.name2) ||
				compareText(an?.name4 ?? an?.name3, bn?.name4 ?? bn?.name3) ||
				compareText(b.gathering_date, a.gathering_date)
			);
		});
};

// Specimen records need a specimen role. Basic access hides the locality of
// conservation taxa; full access shows everything.
const SPECIMEN_ROLES = ["specimen", "specimen_basic"] as const;

export const specimensHandlers = [
	http.get(url(ENDPOINTS.SPECIMENS.SEARCH), ({ request }) => {
		const denied = requireRole([...SPECIMEN_ROLES]);
		if (denied) return denied;
		const requestUrl = new URL(request.url);
		const { page, pageSize } = readPageParams(requestUrl);
		const found = searchRecords(requestUrl.searchParams);
		if (!pageInRange(found.length, page, pageSize)) return invalidPage();
		const envelope = paginate(found, page, pageSize);
		return HttpResponse.json({
			...envelope,
			results: envelope.results.map(viewOf),
		});
	}),

	http.get(url("/specimens/:id"), ({ params }) => {
		const denied = requireRole([...SPECIMEN_ROLES]);
		if (denied) return denied;
		const record = specimenRecords.find((s) => s.id === Number(params.id));
		if (!record) return notFound("Specimen");
		return HttpResponse.json(viewOf(record));
	}),

	http.get(url("/names/:id/specimens"), ({ params, request }) => {
		const denied = requireRole([...SPECIMEN_ROLES]);
		if (denied) return denied;
		const requestUrl = new URL(request.url);
		const { page, pageSize } = readPageParams(requestUrl);
		const found = specimenRecords.filter(
			(s) => s.name_id === Number(params.id)
		);
		if (!pageInRange(found.length, page, pageSize)) return invalidPage();
		const envelope = paginate(found, page, pageSize);
		return HttpResponse.json({
			...envelope,
			results: envelope.results.map(viewOf),
		});
	}),

	// Map data is public: rounded locations unless the viewer has full access.
	http.get(url("/names/:id/map/polygons"), ({ params }) => {
		const ids = new Set(descendantIds(Number(params.id)));
		const counts = new Map<string, MapPoint>();
		for (const record of specimenRecords) {
			if (!record.name_id || !ids.has(record.name_id)) continue;
			const { lat, lng } = mapCoordinates(record);
			if (lat === null || lng === null) continue;
			const key = `${lat}|${lng}`;
			const existing = counts.get(key);
			if (existing) existing.count += 1;
			else counts.set(key, { lat, lng, count: 1 });
		}
		return HttpResponse.json([...counts.values()]);
	}),

	http.get(url("/names/:id/map/features"), ({ params }) => {
		const ids = new Set(descendantIds(Number(params.id)));
		const features = specimenRecords.flatMap((record) => {
			if (!record.name_id || !ids.has(record.name_id)) return [];
			const { lat, lng } = mapCoordinates(record);
			if (lat === null || lng === null) return [];
			return [
				{
					type: "Feature" as const,
					properties: { id: String(record.id).padStart(8, "0") },
					geometry: { type: "Point" as const, coordinates: [lng, lat] },
				},
			];
		});
		return HttpResponse.json({ type: "FeatureCollection", features });
	}),
];
