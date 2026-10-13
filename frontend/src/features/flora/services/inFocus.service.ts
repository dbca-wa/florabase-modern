import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	InFocusListParams,
	InFocusPost,
	InFocusTag,
	Paginated,
} from "@/shared/types";

// Data access for In Focus (Plant of the Month and other feature) posts.
export const inFocusService = {
	/** Paged list of posts, newest first, without their bodies. */
	list: (params?: InFocusListParams): Promise<Paginated<InFocusPost>> =>
		apiClient.get<Paginated<InFocusPost>>(ENDPOINTS.IN_FOCUS.LIST, {
			params,
		}),
	/** A single post, including its body. */
	getById: (id: string): Promise<InFocusPost> =>
		apiClient.get<InFocusPost>(ENDPOINTS.IN_FOCUS.DETAIL(id)),
	/** Every tag with its post count. */
	tags: (): Promise<InFocusTag[]> =>
		apiClient.get<InFocusTag[]>(ENDPOINTS.IN_FOCUS.TAGS),
};
