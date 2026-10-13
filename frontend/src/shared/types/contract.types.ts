// Request and response shapes for the backend contract.
//
// These pair with the ENDPOINTS constants and the domain models to define what
// the mock API returns today and what the real backend must return later.

import type {
	Name,
	Specimen,
	NuytsiaIssue,
	NuytsiaArticle,
	NuytsiaAuthor,
	NuytsiaVolume,
	InFocusPost,
	FloraStatistics,
	Description,
	Distribution,
	AccountUser,
} from "./domain.types";

/** Standard paged list envelope (Django REST style). */
export interface Paginated<T> {
	count: number;
	page: number;
	page_size: number;
	results: T[];
}

/** Common list query parameters. */
export interface ListParams {
	page?: number;
	page_size?: number;
	search?: string;
	ordering?: string;
}

/** In Focus list parameters. */
export interface InFocusListParams extends ListParams {
	/** Only posts carrying this tag slug. */
	tag?: string;
}

/** Advanced name-search parameters. */
export interface NameSearchParams extends ListParams {
	family?: string;
	genus?: string;
	species?: string;
	author?: string;
	vernacular?: string;
	conservation_code?: string;
	current_only?: boolean;
}

export interface SpecimenSearchParams extends ListParams {
	name_id?: number;
	collector?: string;
}

/** Aggregated taxon profile combining a name with its related content. */
export interface TaxonProfile {
	name: Name;
	description: Description | null;
	distribution: Distribution[];
	specimen_count: number;
}

export type NameListResponse = Paginated<Name>;
export type SpecimenListResponse = Paginated<Specimen>;
export type NuytsiaIssueListResponse = Paginated<NuytsiaIssue>;
export type NuytsiaArticleListResponse = Paginated<NuytsiaArticle>;
export type InFocusListResponse = Paginated<InFocusPost>;

export interface NuytsiaHome {
	current_issue: NuytsiaIssue | null;
	volumes: NuytsiaVolume[];
}

/** An issue paired with the articles it contains. */
export interface NuytsiaIssueDetail {
	issue: NuytsiaIssue;
	articles: NuytsiaArticle[];
}

export type NuytsiaAuthorsResponse = NuytsiaAuthor[];
export type FloraStatisticsResponse = FloraStatistics;

// Auth ---------------------------------------------------------------------

export interface LoginRequest {
	username: string;
	password: string;
}

export interface SignUpRequest {
	username: string;
	email: string;
	password: string;
	first_name?: string;
	last_name?: string;
}

export interface ForgotPasswordRequest {
	email: string;
}

export type CurrentUserResponse = AccountUser | null;
