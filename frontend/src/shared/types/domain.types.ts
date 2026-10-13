// Core domain models for the WA Herbarium flora database.
//
// These describe the shapes exchanged with the backend. They are the single
// source of truth shared by services, hooks, fixtures, and components.

/** Taxonomic rank of a name, coarse-grained for UI purposes. */
export type TaxonRank =
	| "kingdom"
	| "division"
	| "class"
	| "order"
	| "family"
	| "genus"
	| "species"
	| "infraspecies";

/** Conservation status code (e.g. Threatened, Priority 1-4). */
export type ConservationCode = "T" | "P1" | "P2" | "P3" | "P4" | "X" | null;

/**
 * A taxon name from the WA Census - the central entity of the flora database.
 */
export interface Name {
	id: number;
	/** Full scientific name, unformatted (e.g. "Acacia acuminata Benth."). */
	full_name: string;
	rank: TaxonRank;
	family: string | null;
	genus: string | null;
	species: string | null;
	infraspecies: string | null;
	author: string | null;
	vernacular_name: string | null;
	/** True for the currently accepted name, false for a synonym. */
	is_current: boolean;
	is_naturalised: boolean;
	conservation_code: ConservationCode;
	/** Availability flags that drive profile/browse affordances. */
	has_key: boolean;
	has_map: boolean;
	has_photo: boolean;
	parent_id: number | null;
}

/** How precisely a specimen's coordinates may be shown. */
export type CoordinateSensitivity = "public" | "restricted";

/** A WA Herbarium specimen record. */
export interface Specimen {
	id: number;
	name_id: number;
	name: string;
	collector: string | null;
	collector_number: string | null;
	gathering_date: string | null;
	locality: string | null;
	latitude: number | null;
	longitude: number | null;
	/** Whether precise coordinates are gated behind specimen access. */
	sensitivity: CoordinateSensitivity;
	type_status: string | null;
	project_code: string | null;
}

/** Descriptive-catalogue profile content for a taxon. */
export interface Description {
	name_id: number;
	habit: string | null;
	habitat: string | null;
	height: string | null;
	flower_colour: string | null;
	phenology: string | null;
	soil_type: string | null;
	body: string | null;
}

/** A distribution statement entry, tied to an area/layer code. */
export interface Distribution {
	name_id: number;
	area_code: string;
	area_name: string;
}

/** A synonymy / cross-reference link between names. */
export interface NameCrossReference {
	name_id: number;
	related_name_id: number;
	related_name: string;
	relationship: "synonym" | "basionym" | "misapplied";
}

/** A taxonomic literature reference linked to a name. */
export interface TaxLitReference {
	id: number;
	name_id: number;
	citation: string;
	year: number | null;
}

// Nuytsia journal ---------------------------------------------------------

export interface NuytsiaVolume {
	id: number;
	number: number;
	year: number;
}

export interface NuytsiaIssue {
	id: number;
	volume_id: number;
	number: number;
	published_date: string | null;
}

export interface NuytsiaArticle {
	id: number;
	issue_id: number;
	title: string;
	authors: string[];
	page_start: number | null;
	page_end: number | null;
	abstract: string | null;
	pdf_url: string | null;
}

export interface NuytsiaAuthor {
	id: number;
	name: string;
	article_count: number;
}

/** An "In Focus" (Plant of the Month) feature post. */
export interface InFocusPost {
	/** The blog platform's post identifier. */
	id: string;
	/** May contain inline HTML, such as italic scientific names. */
	title: string;
	/** May contain inline HTML. */
	subtitle: string | null;
	/** Short summary for cards. May contain inline HTML. */
	excerpt: string | null;
	/** The full post body as HTML. Omitted (null) in list responses. */
	html: string | null;
	/** Absolute URL of the post's feature image. */
	feature_image: string | null;
	/** ISO 8601 date and time the post was published. */
	published_at: string;
	/** ISO 8601 date and time of a later material update, if any. */
	updated_at: string | null;
	tags: InFocusTagRef[];
}

/** A tag as attached to a post. */
export interface InFocusTagRef {
	slug: string;
	name: string;
}

/** A tag with the number of posts that carry it, for the tag list. */
export interface InFocusTag extends InFocusTagRef {
	/** The label shown in the tag list, such as "Plant of the Month". */
	description: string;
	count: number;
}

/**
 * A Herbarium project surfaced under the flora section. The list view only
 * needs slug and title; detail views may carry richer, optional content.
 */
export interface Project {
	slug: string;
	title: string;
	subtitle?: string | null;
	description?: string | null;
	body?: string | null;
}

/** Flora statistics summary for the statistics dashboard. */
export interface FloraStatistics {
	total_names: number;
	current_names: number;
	families: number;
	genera: number;
	species: number;
	naturalised: number;
	conservation_taxa: number;
}

// Users and roles ---------------------------------------------------------

/** Legacy Florabase permission roles. */
export type Role =
	| "guest"
	| "user"
	| "potm_editor"
	| "potm_viewer"
	| "specimen_basic"
	| "specimen"
	| "manager"
	| "admin";

export interface Subscription {
	is_active: boolean;
	expires_at: string | null;
}

/** An authenticated account, including its roles and subscription state. */
export interface AccountUser {
	id: number;
	username: string;
	email: string;
	first_name: string | null;
	last_name: string | null;
	roles: Role[];
	subscription: Subscription | null;
}

/**
 * A notice shown to every visitor while it is in effect, such as planned
 * downtime. The API returns only notices whose period includes the current time.
 */
export interface SiteNotice {
	title: string;
	content: string;
	/** ISO 8601 date and time with offset. */
	start: string;
	/** ISO 8601 date and time with offset, or null for no end. */
	end: string | null;
}
