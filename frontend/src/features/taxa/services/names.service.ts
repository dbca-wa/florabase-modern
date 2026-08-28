import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	Name,
	NameSearchParams,
	Paginated,
	TaxonProfile,
} from "@/shared/types";

// Data access for taxon names. All requests go through the shared apiClient so
// base URL, credentials, and error handling stay consistent across features.

export const namesService = {
	/** Search names with optional name and descriptive filters. */
	search: (params: NameSearchParams): Promise<Paginated<Name>> =>
		apiClient.get<Paginated<Name>>(ENDPOINTS.NAMES.SEARCH, { params }),

	/** List currently accepted names only. */
	getCurrent: (params: NameSearchParams = {}): Promise<Paginated<Name>> =>
		apiClient.get<Paginated<Name>>(ENDPOINTS.NAMES.CURRENT, { params }),

	/** Fetch a single name by id. */
	getById: (id: string | number): Promise<Name> =>
		apiClient.get<Name>(ENDPOINTS.NAMES.DETAIL(id)),

	/** Fetch the aggregated profile (name, description, distribution, counts). */
	getProfile: (id: string | number): Promise<TaxonProfile> =>
		apiClient.get<TaxonProfile>(ENDPOINTS.NAMES.PROFILE(id)),
};
