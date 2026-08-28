import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	ListParams,
	NuytsiaArticle,
	NuytsiaAuthor,
	NuytsiaHome,
	NuytsiaIssue,
	NuytsiaIssueDetail,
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

	getArticle: (id: string | number): Promise<NuytsiaArticle> =>
		apiClient.get<NuytsiaArticle>(ENDPOINTS.NUYTSIA.ARTICLE_DETAIL(id)),

	getAuthors: (): Promise<NuytsiaAuthor[]> =>
		apiClient.get<NuytsiaAuthor[]>(ENDPOINTS.NUYTSIA.AUTHORS),

	searchArticles: (params?: ListParams): Promise<Paginated<NuytsiaArticle>> =>
		apiClient.get<Paginated<NuytsiaArticle>>(ENDPOINTS.NUYTSIA.SEARCH, {
			params,
		}),
};
