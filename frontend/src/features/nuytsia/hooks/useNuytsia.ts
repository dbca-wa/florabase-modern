import { useQuery } from "@tanstack/react-query";
import type { ListParams, NuytsiaSearchParams } from "@/shared/types";
import { nuytsiaService } from "../services/nuytsia.service";
const STALE_TIME = 10 * 60 * 1000;
// Query-key factory for the Nuytsia section. Keys are hierarchical so a broad
// invalidation (e.g. everything under "issues") stays easy.
export const nuytsiaKeys = {
	all: ["nuytsia"] as const,
	home: () => [...nuytsiaKeys.all, "home"] as const,
	currentIssue: () => [...nuytsiaKeys.all, "current-issue"] as const,
	issues: () => [...nuytsiaKeys.all, "issues"] as const,
	issueList: (params?: ListParams) =>
		[...nuytsiaKeys.issues(), "list", params ?? {}] as const,
	issue: (id: string | number) =>
		[...nuytsiaKeys.issues(), "detail", id] as const,
	volume: (id: string | number) =>
		[...nuytsiaKeys.all, "volumes", "detail", id] as const,
	articles: () => [...nuytsiaKeys.all, "articles"] as const,
	article: (id: string | number) =>
		[...nuytsiaKeys.articles(), "detail", id] as const,
	authors: () => [...nuytsiaKeys.all, "authors"] as const,
	search: (params?: NuytsiaSearchParams) =>
		[...nuytsiaKeys.all, "search", params ?? {}] as const,
};
/** Journal landing content: the current issue and the list of volumes. */
export const useNuytsiaHome = () =>
	useQuery({
		queryKey: nuytsiaKeys.home(),
		queryFn: nuytsiaService.getHome,
		staleTime: STALE_TIME,
	});
/** The most recently published issue. */
export const useNuytsiaCurrentIssue = () =>
	useQuery({
		queryKey: nuytsiaKeys.currentIssue(),
		queryFn: nuytsiaService.getCurrentIssue,
		staleTime: STALE_TIME,
	});
/** Paged list of all issues. */
export const useNuytsiaIssues = (params?: ListParams) =>
	useQuery({
		queryKey: nuytsiaKeys.issueList(params),
		queryFn: () => nuytsiaService.getIssues(params),
		staleTime: STALE_TIME,
	});
/** A single issue together with its articles. */
export const useNuytsiaIssue = (id: string | number | undefined) =>
	useQuery({
		queryKey: nuytsiaKeys.issue(id ?? ""),
		queryFn: () => nuytsiaService.getIssue(id as string | number),
		staleTime: STALE_TIME,
		enabled: !!id,
	});
/** A volume with its issues and their articles. */
export const useNuytsiaVolume = (id: string | number | undefined) =>
	useQuery({
		queryKey: nuytsiaKeys.volume(id ?? ""),
		queryFn: () => nuytsiaService.getVolume(id as string | number),
		staleTime: STALE_TIME,
		enabled: !!id,
	});
/** A single article with its issue and volume. */
export const useNuytsiaArticle = (id: string | number | undefined) =>
	useQuery({
		queryKey: nuytsiaKeys.article(id ?? ""),
		queryFn: () => nuytsiaService.getArticle(id as string | number),
		staleTime: STALE_TIME,
		enabled: !!id,
	});
/** Contributing authors and their article counts. */
export const useNuytsiaAuthors = () =>
	useQuery({
		queryKey: nuytsiaKeys.authors(),
		queryFn: nuytsiaService.getAuthors,
		staleTime: STALE_TIME,
	});
/** Article search results; pass undefined until a search has been submitted. */
export const useNuytsiaSearch = (params?: NuytsiaSearchParams) =>
	useQuery({
		queryKey: nuytsiaKeys.search(params),
		queryFn: () => nuytsiaService.searchArticles(params),
		staleTime: STALE_TIME,
		enabled: !!params,
	});
