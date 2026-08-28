import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	Specimen,
	SpecimenSearchParams,
	Paginated,
} from "@/shared/types";

// Data access for herbarium specimen records.

export const specimensService = {
	/** Search specimens, optionally scoped to a name or collector. */
	search: (params: SpecimenSearchParams): Promise<Paginated<Specimen>> =>
		apiClient.get<Paginated<Specimen>>(ENDPOINTS.SPECIMENS.SEARCH, {
			params,
		}),

	/** Fetch a single specimen by id. */
	getById: (id: string | number): Promise<Specimen> =>
		apiClient.get<Specimen>(ENDPOINTS.SPECIMENS.DETAIL(id)),
};
