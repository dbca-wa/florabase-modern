import { useQuery } from "@tanstack/react-query";
import type { InFocusListParams } from "@/shared/types";
import { inFocusService } from "../services/inFocus.service";

const STALE_TIME = 10 * 60 * 1000;

// Query-key factory for In Focus posts.
export const inFocusKeys = {
	all: ["in-focus"] as const,
	lists: () => [...inFocusKeys.all, "list"] as const,
	list: (params?: InFocusListParams) =>
		[...inFocusKeys.lists(), params ?? {}] as const,
	details: () => [...inFocusKeys.all, "detail"] as const,
	detail: (id: string) => [...inFocusKeys.details(), id] as const,
	tags: () => [...inFocusKeys.all, "tags"] as const,
};

/** Paged list of posts, optionally for one tag. */
export const useInFocusPosts = (params?: InFocusListParams) =>
	useQuery({
		queryKey: inFocusKeys.list(params),
		queryFn: () => inFocusService.list(params),
		staleTime: STALE_TIME,
	});

/** A single post, skipping the request until an id is available. */
export const useInFocusPost = (id: string | undefined) =>
	useQuery({
		queryKey: inFocusKeys.detail(id ?? ""),
		queryFn: () => inFocusService.getById(id as string),
		staleTime: STALE_TIME,
		enabled: !!id,
	});

/** Every tag with its post count, for the In Focus sidebar. */
export const useInFocusTags = () =>
	useQuery({
		queryKey: inFocusKeys.tags(),
		queryFn: inFocusService.tags,
		staleTime: STALE_TIME,
	});
