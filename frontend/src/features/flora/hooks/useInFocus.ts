import { useQuery } from "@tanstack/react-query";
import type { ListParams } from "@/shared/types";
import { inFocusService } from "../services/inFocus.service";

const STALE_TIME = 10 * 60 * 1000;

// Query-key factory for In Focus posts. Keys are hierarchical so a broad
// invalidation (everything under "in-focus") stays easy.
export const inFocusKeys = {
	all: ["in-focus"] as const,
	lists: () => [...inFocusKeys.all, "list"] as const,
	list: (params?: ListParams) =>
		[...inFocusKeys.lists(), params ?? {}] as const,
	details: () => [...inFocusKeys.all, "detail"] as const,
	detail: (id: string | number) => [...inFocusKeys.details(), id] as const,
};

/** Paged list of feature posts for the In Focus landing page. */
export const useInFocusPosts = (params?: ListParams) =>
	useQuery({
		queryKey: inFocusKeys.list(params),
		queryFn: () => inFocusService.list(params),
		staleTime: STALE_TIME,
	});

/** A single feature post, skipping the request until an id is available. */
export const useInFocusPost = (id: string | number | undefined) =>
	useQuery({
		queryKey: inFocusKeys.detail(id ?? ""),
		queryFn: () => inFocusService.getById(id as string | number),
		staleTime: STALE_TIME,
		enabled: !!id,
	});
