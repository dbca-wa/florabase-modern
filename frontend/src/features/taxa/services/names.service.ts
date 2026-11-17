import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	CodeOption,
	MapFeatureCollection,
	MapPoint,
	Name,
	NameChildren,
	NameCurrency,
	NamePhotos,
	NameSearchParams,
	NameSearchResponse,
	Paginated,
	TaxonProfile,
} from "@/shared/types";

// Data access for taxon names. All requests go through the shared apiClient so
// base URL, credentials, and error handling stay consistent across features.

export const namesService = {
	/** Search names with optional name and descriptive filters. */
	search: (params: NameSearchParams): Promise<NameSearchResponse> =>
		apiClient.get<NameSearchResponse>(ENDPOINTS.NAMES.SEARCH, { params }),

	/** List currently accepted names only. */
	getCurrent: (params: NameSearchParams = {}): Promise<Paginated<Name>> =>
		apiClient.get<Paginated<Name>>(ENDPOINTS.NAMES.CURRENT, { params }),

	/** Fetch a single name by id. */
	getById: (id: string | number): Promise<Name> =>
		apiClient.get<Name>(ENDPOINTS.NAMES.DETAIL(id)),

	/** Fetch the aggregated profile (name, description, distribution, counts). */
	getProfile: (id: string | number): Promise<TaxonProfile> =>
		apiClient.get<TaxonProfile>(ENDPOINTS.NAMES.PROFILE(id)),

	/** Letters that start at least one family name, in alphabetical order. */
	getFamilyLetters: (): Promise<string[]> =>
		apiClient.get<string[]>(ENDPOINTS.NAMES.FAMILY_LETTERS),

	/** Families whose name starts with the given letter. */
	getFamilies: (letter: string): Promise<Name[]> =>
		apiClient.get<Name[]>(ENDPOINTS.NAMES.FAMILIES, { params: { letter } }),

	/** The areas a distribution search can filter on, grouped by layer. */
	getAreas: (): Promise<CodeOption[]> =>
		apiClient.get<CodeOption[]>(ENDPOINTS.NAMES.AREAS),
	/** A name together with the names directly beneath it. */
	getChildren: (id: string | number): Promise<NameChildren> =>
		apiClient.get<NameChildren>(ENDPOINTS.NAMES.CHILDREN(id)),

	/** A name with the cross-references that say whether and why it is current. */
	getCurrency: (id: string | number): Promise<NameCurrency> =>
		apiClient.get<NameCurrency>(ENDPOINTS.NAMES.CURRENCY(id)),
	/** A name together with its photographs. */
	getPhotos: (id: string | number): Promise<NamePhotos> =>
		apiClient.get<NamePhotos>(ENDPOINTS.NAMES.PHOTOS(id)),

	/** Specimen locations for a species or lower name, as GeoJSON points. */
	getMapFeatures: (id: string | number): Promise<MapFeatureCollection> =>
		apiClient.get<MapFeatureCollection>(
			ENDPOINTS.DISTRIBUTIONS.MAP_FEATURES(id)
		),

	/** Weighted specimen locations for a genus or higher name. */
	getMapPoints: (id: string | number): Promise<MapPoint[]> =>
		apiClient.get<MapPoint[]>(ENDPOINTS.DISTRIBUTIONS.MAP_POLYGONS(id)),
};
