import { useQuery } from "@tanstack/react-query";
import { projectsService } from "../services/projects.service";

const STALE_TIME = 10 * 60 * 1000;

// Query-key factory for Herbarium projects.
export const projectKeys = {
	all: ["projects"] as const,
	lists: () => [...projectKeys.all, "list"] as const,
	details: () => [...projectKeys.all, "detail"] as const,
	detail: (slug: string) => [...projectKeys.details(), slug] as const,
};

/** All projects for the projects landing page. */
export const useProjects = () =>
	useQuery({
		queryKey: projectKeys.lists(),
		queryFn: projectsService.list,
		staleTime: STALE_TIME,
	});

/** A single project, skipping the request until a slug is available. */
export const useProject = (slug: string | undefined) =>
	useQuery({
		queryKey: projectKeys.detail(slug ?? ""),
		queryFn: () => projectsService.getBySlug(slug as string),
		staleTime: STALE_TIME,
		enabled: !!slug,
	});
