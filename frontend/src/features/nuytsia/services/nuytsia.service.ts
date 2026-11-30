import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	ListParams,
	NuytsiaArticle,
	NuytsiaArticleDetail,
	NuytsiaAuthor,
	NuytsiaHome,
	NuytsiaIssue,
	NuytsiaIssueDetail,
	NuytsiaSearchParams,
	NuytsiaVolumeDetail,
	Paginated,
} from "@/shared/types";
// Data access for the Nuytsia journal section. Every call goes through the
// shared API client so the same code works against the mock API and the real
// backend.
export const nuytsiaService = {
	getHome: (): Promise<NuytsiaHome> =>
		apiClient.get<NuytsiaHome>(ENDPOINTS.NUYTSIA.HOME),
	getCurrentIssue: (): Promise<NuytsiaIssue | null> =>
		apiClient.get<NuytsiaIssue | null>(ENDPOINTS.NUYTSIA.CURRENT_ISSUE),
	getIssues: (params?: ListParams): Promise<Paginated<NuytsiaIssue>> =>
		apiClient.get<Paginated<NuytsiaIssue>>(ENDPOINTS.NUYTSIA.ISSUES, {
			params,
		}),
	getIssue: (id: string | number): Promise<NuytsiaIssueDetail> =>
		apiClient.get<NuytsiaIssueDetail>(ENDPOINTS.NUYTSIA.ISSUE_DETAIL(id)),
	getVolume: (id: string | number): Promise<NuytsiaVolumeDetail> =>
		apiClient.get<NuytsiaVolumeDetail>(ENDPOINTS.NUYTSIA.VOLUME_DETAIL(id)),
	getArticle: (id: string | number): Promise<NuytsiaArticleDetail> =>
		apiClient.get<NuytsiaArticleDetail>(ENDPOINTS.NUYTSIA.ARTICLE_DETAIL(id)),
	getAuthors: (): Promise<NuytsiaAuthor[]> =>
		apiClient.get<NuytsiaAuthor[]>(ENDPOINTS.NUYTSIA.AUTHORS),
	searchArticles: (
		params?: NuytsiaSearchParams
	): Promise<Paginated<NuytsiaArticle>> =>
		apiClient.get<Paginated<NuytsiaArticle>>(ENDPOINTS.NUYTSIA.SEARCH, {
			params,
		}),
};
