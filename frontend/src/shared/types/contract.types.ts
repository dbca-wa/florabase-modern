// Request and response shapes for the backend contract.
//
// These pair with the ENDPOINTS constants and the domain models to define what
// the mock API returns today and what the real backend must return later.

import type {
	Name,
	XRef,
	ProfilePhoto,
	ProfileKey,
	StatisticsYear,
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
	/** Quick search: whitespace-separated tokens, each matched against the name fields. */
	q?: string;
	family?: string;
	genus?: string;
	species?: string;
	infraspecies?: string;
	informal?: string;
	author?: string;
	reference?: string;
	name_id?: number | string;
	vernacular?: string;
	/** Census code, or "*" for any conservation code. */
	conservation_code?: string;
	habit?: string;
	habitat?: string;
	soil_type?: string;
	flower_colour?: string;
	/** Flowering month number (1 to 12). */
	phenology?: number | string;
	/** "yes" or "no". */
	is_current?: string;
	current_only?: boolean;
	/** Comma-separated naturalised status codes, for example "A,N". */
	origin?: string;
	/** "yes" or "no". */
	photo_exists?: string;
	/** Broad group code; "ANGIO" means dicots and monocots. */
	supra_code?: string;
	/** Comma-separated areas, as layer and area code (IBRA_AVW), the taxon must occur in. */
	features?: string;
	/** How multiple features combine: "union" (any) or "intersection" (all). */
	op?: "union" | "intersection";
}
export interface SpecimenSearchParams extends ListParams {
	name_id?: number | string;
	specimen_id?: number | string;
	genus?: string;
	species?: string;
	infraspecies?: string;
	collector?: string;
	collector_number?: string;
	locality?: string;
	state?: string;
	acquired_from?: string;
	duplicates_to?: string;
}

/** A page of names plus the family and genus names above them. */
export interface NameSearchResponse extends Paginated<Name> {
	/** Ancestors (family to genus rank) of the names on this page. */
	parents: Name[];
}

/** A name with the names directly beneath it, for the family browse tree. */
export interface NameChildren {
	name: Name;
	children: Name[];
}

/** A name with the cross-references that link it to current and old names. */
export interface NameCurrency {
	name: Name;
	/** The curator's note on the name, if any. */
	comments: string | null;
	cross_references: XRef[];
}

/** A code with its display label, for select lists and the codes help page. */
export interface CodeOption {
	code: string;
	label: string;
	/** The group the option belongs to, such as an area layer. */
	group?: string;
}

export interface NamePhotos {
	name: Name;
	photos: ProfilePhoto[];
}

export interface NameKeys {
	name: Name;
	keys: ProfileKey[];
}

/** Years for which flora statistics are published, oldest first. */
export type StatisticsYearsResponse = number[];
export type StatisticsYearResponse = StatisticsYear;

/** A map point: rounded location and the number of specimens there. */
export interface MapPoint {
	lat: number;
	lng: number;
	count: number;
}

/** A specimen location on a species map, one point per collection. */
export interface MapFeature {
	type: "Feature";
	properties: { id: string };
	geometry: { type: "Point"; coordinates: [number, number] };
}

export interface MapFeatureCollection {
	type: "FeatureCollection";
	features: MapFeature[];
}

/** Bioregion layers drawn as outlines on maps. */
export type RegionLayer = "IBRA" | "IMCRA";

/** An IBRA or IMCRA area outline. */
export interface RegionFeature {
	type: "Feature";
	properties: { layer: RegionLayer; code: string; name: string };
	geometry: {
		type: "Polygon" | "MultiPolygon";
		coordinates: number[][][] | number[][][][];
	};
}

export interface RegionCollection {
	type: "FeatureCollection";
	features: RegionFeature[];
}

/** Aggregated taxon profile combining a name with its related content. */
export interface TaxonProfile {
	name: Name;
	description: Description | null;
	distribution: Distribution[];
	specimen_count: number;
	/** Family, genus and any other ancestors, highest rank first. */
	breadcrumbs: Name[];
	photos: ProfilePhoto[];
	keys: ProfileKey[];
	/** Cross-references where this name is the old or the new name. */
	cross_references: XRef[];
	/** Weed note HTML, for names covered by the weed project. */
	weed_note: string | null;
	/** Who compiled the weed note. Null when the note is absent. */
	weed_note_compiler: string | null;
	/** When the weed note was last modified (ISO date). */
	weed_note_modified_on: string | null;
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
	volume: NuytsiaVolume;
	articles: NuytsiaArticle[];
}
/** An article with the issue and volume it was published in. */
export interface NuytsiaArticleDetail {
	article: NuytsiaArticle;
	issue: NuytsiaIssue;
	volume: NuytsiaVolume;
}
/** A volume with its issues and their articles. */
export interface NuytsiaVolumeDetail {
	volume: NuytsiaVolume;
	issues: NuytsiaIssueDetail[];
}
/** Article search parameters. */
export interface NuytsiaSearchParams extends ListParams {
	title?: string;
	abstract?: string;
	author?: string;
	part?: string;
	volume?: number | string;
	year?: number | string;
	type?: string;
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
	password: string;
	passwordConfirmation: string;
	/** The access asked for: "specimen" or "user". */
	requestedRole: string;
	/** "yes" for a shared or group account. */
	isGroup: string;
	givenName: string;
	surname: string;
	companyOrGroupName: string;
	emailAddress: string;
	telephone: string;
	street1: string;
	street2: string;
	suburb: string;
	state: string;
	postalCode: string;
	country: string;
	securityQuestion: string;
	securityAnswer: string;
}

export type CurrentUserResponse = AccountUser | null;

/** Admin user search parameters. */
export interface AdminUserListParams extends ListParams {
	/** First letter of the surname. */
	letter?: string;
	role?: string;
}

/** Change to a user's roles or status made by an administrator. */
export interface AdminUserUpdateRequest {
	first_name?: string;
	last_name?: string;
	email?: string;
	roles?: AccountUser["roles"];
	is_disabled?: boolean;
}

/** Forgotten-password steps. */
export interface PasswordResetRequest {
	email: string;
}
export interface PasswordResetConfirmRequest {
	token: string;
	password: string;
}

/** Email address confirmation after sign-up. */
export interface SignUpConfirmRequest {
	token: string;
}
export interface SignUpConfirmResponse {
	detail: string;
	/** Whether the person asked for specimen access when signing up. */
	wants_specimen_access: boolean;
}

/** Fields shared by the help forms (contact, mail and fix name). */
export interface HelpMessageRequest {
	name: string;
	email: string;
	message: string;
	name_id?: number;
}

/** A field-keyed validation error body (HTTP 400). */
export type FieldErrors = Record<string, string[]>;

/** A curated interactive identification key in the list on the keys page. */
export interface CuratedKey {
	id: number;
	/** Title, which may contain inline HTML such as italics. */
	title: string;
	/** Paragraphs describing the key; each may contain inline HTML. */
	abstract: string[];
	/** The authors as inline HTML, when the key credits them. */
	authors: string | null;
	/** The software that runs the key, when it is one of the two listed. */
	type: "lucid" | "delta" | null;
	start_links: { url: string; text: string }[];
	/** Set when the card spans the full row instead of the usual third. */
	wide: boolean;
}

/** The curated keys together with the families that have a WAGenera key. */
export interface CuratedKeyList {
	keys: CuratedKey[];
	wagenera_families: { id: number; name: string }[];
}
