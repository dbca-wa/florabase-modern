import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { InFocusPost, ListParams, Paginated } from "@/shared/types";

// Data access for In Focus (Plant of the Month) feature posts. Requests go
// through the shared apiClient so base URL, credentials, and error handling
// stay consistent across features.
export const inFocusService = {
	/** Paged list of feature posts, newest first. */
	list: (params?: ListParams): Promise<Paginated<InFocusPost>> =>
		apiClient.get<Paginated<InFocusPost>>(ENDPOINTS.IN_FOCUS.LIST, {
			params,
		}),

	/** A single feature post by id. */
	getById: (id: string | number): Promise<InFocusPost> =>
		apiClient.get<InFocusPost>(ENDPOINTS.IN_FOCUS.DETAIL(id)),
};
