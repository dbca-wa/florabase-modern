import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { Project } from "@/shared/types";

// Data access for Herbarium projects listed under the flora section. Requests
// go through the shared apiClient so base URL and error handling stay
// consistent across features.
export const projectsService = {
	/** All projects, as a simple list of slug/title entries. */
	list: (): Promise<Project[]> =>
		apiClient.get<Project[]>(ENDPOINTS.PROJECTS.LIST),

	/** A single project by slug, including any richer detail content. */
	getBySlug: (slug: string): Promise<Project> =>
		apiClient.get<Project>(ENDPOINTS.PROJECTS.DETAIL(slug)),
};
