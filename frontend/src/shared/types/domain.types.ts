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
	/** Census rank identifier (10 kingdom, 140 family, 180 genus, 220 species). */
	rank_id: number;
	/** Census rank label, such as "Family" or "Subspecies". */
	rank_name: string;
	/** Name parts as stored in the census, used to italicise scientific names. */
	name1: string | null;
	name2: string | null;
	rank3: string | null;
	name3: string | null;
	rank4: string | null;
	name4: string | null;
	/** Census naturalised status: A alien, N native, U uncertain, M mixed. */
	naturalised_status: NaturalisedStatus;
	/** Commonwealth (EPBC) and IUCN listing codes. */
	epbc_code: string | null;
	iucn_code: string | null;
	/** The family the name belongs to, for names below family rank. */
	family_id: number | null;
	/** Broad group code, such as DICOT, MONOCOT, FERN, MOSS. */
	supra_code: string | null;
	/** Phrase-name or manuscript-name text, where the name is informal. */
	informal: string | null;
	/** Place of publication, such as "Fl. Austral. 5: 12 (1870)". */
	reference: string | null;
	/** Year of publication, if known. */
	published_year: number | null;
}
/** Census naturalised status codes. */
export type NaturalisedStatus = "A" | "N" | "U" | "M" | null;

/** How precisely a specimen's coordinates may be shown. */
export type CoordinateSensitivity = "public" | "restricted";

/** A WA Herbarium specimen record. */
export interface Specimen {
	id: number;
	name_id: number | null;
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
	/** Herbarium record basis, such as "PreservedSpecimen". */
	record_basis: string | null;
	higher_taxon: string | null;
	gathering_date_end: string | null;
	text_gathering_date: string | null;
	near_named_place: string | null;
	state: string | null;
	country_name: string | null;
	vegetation: string | null;
	biotope_text: string | null;
	frequency: string | null;
	notes: string | null;
	datum: string | null;
	/** Census conservation code of the identified name, if any. */
	conservation_code: ConservationCode;
	is_alien: boolean;
	/**
	 * Whether the viewer may see the locality text and precise coordinates.
	 * When false those fields are null and only the nearest named place shows.
	 */
	can_see_detailed_locality: boolean;
	identifier: string | null;
	/** How the identifier dealt with the sheet: det., conf., cit., upg. or tss. */
	identifier_role?: string | null;
	identification_date: string | null;
	acquired_from: string | null;
	duplicates_distributed_to: string | null;
}

/** Descriptive-catalogue profile content for a taxon. */
export interface Description {
	name_id: number;
	perennation: string | null;
	life_form: string | null;
	comments: string | null;
	phenology_full: string | null;
	/** Literature the description draws on. May contain inline HTML. */
	references: string | null;
	habit: string | null;
	habitat: string | null;
	height: string | null;
	flower_colour: string | null;
	phenology: string | null;
	soil_type: string | null;
	body: string | null;
	/** Who last updated the short description, shown under it. */
	updated_by?: string | null;
	/** When the short description was last updated (ISO date). */
	updated_on?: string | null;
	/** Who compiled the scientific description, shown under it. */
	compiler?: string | null;
	/** When the scientific description was last modified (ISO date). */
	modified_on?: string | null;
}

/** A distribution statement entry, tied to an area/layer code. */
export interface Distribution {
	name_id: number;
	area_code: string;
	area_name: string;
	/** Area layer: IBRA region, IBRA_SUB subregion, IMCRA or LGA. */
	layer_code: AreaLayer;
	entry_count: number;
}
export type AreaLayer = "IBRA" | "IBRA_SUB" | "IMCRA" | "LGA";

/** Cross-reference types used by the census to link names. */
export type XRefType =
	"ISY" | "TSY" | "NSY" | "OGV" | "CON" | "ERR" | "MIS" | "EXC" | "FOR";

/** A link from an old (non-current) name to the name that replaces it. */
export interface XRef {
	id: number;
	xref_type: XRefType;
	comments: string | null;
	old_name: Name;
	new_name: Name | null;
}

/** A photograph of a taxon, served from the image store. */
export interface ProfilePhoto {
	id: number;
	name_id: number;
	title: string;
	url: string;
	credit: string;
}

/** An interactive or printable identification key attached to a taxon. */
export interface ProfileKey {
	id: number;
	name_id: number;
	project_code: string;
	title: string;
	filename: string;
	/** Who compiled the key. */
	compiler?: string | null;
}

/** A synonymy / cross-reference link between names. */
export interface NameCrossReference {
	name_id: number;
	related_name_id: number;
	related_name: string;
	relationship: "synonym" | "basionym" | "misapplied";
}

/** A taxonomic literature reference linked to a name. Not exposed yet. */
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
	title: string | null;
	published_date: string | null;
	is_completed: boolean;
	is_special: boolean;
	doi: string | null;
	/** Cover image of the volume, when one has been published. */
	cover_url: string | null;
	/** The whole volume as a single PDF, when available. */
	pdf_url: string | null;
}
export interface NuytsiaIssue {
	id: number;
	volume_id: number;
	/** Volume number the issue belongs to. */
	volume: number;
	number: number;
	/** Part label shown to readers, such as "2" or "1&2"; null when the volume has no parts. */
	part: string | null;
	/** Page range covered by the issue, such as "85–137". */
	pages: string | null;
	published_date: string | null;
	doi: string | null;
}
export interface NuytsiaArticle {
	id: number;
	issue_id: number;
	volume: number;
	/** Part label of the issue the article appeared in, such as "2" or "1&2". */
	part: string | null;
	title: string;
	/** Title with inline HTML, such as italic scientific names. */
	title_html: string;
	authors: string[];
	author_ids: number[];
	/** ORCID iD URL for each author, in the same order as `authors`; null when unknown. */
	author_orcids: (string | null)[];
	page_start: number | null;
	page_end: number | null;
	article_type: string | null;
	abstract: string | null;
	published_date: string | null;
	doi: string | null;
	bhl_url: string | null;
	file_size: number | null;
	pdf_url: string | null;
	name_ids: number[];
	received_date?: string | null;
	accepted_date?: string | null;
	/** The corrigendum that amends this article. */
	corrigendum_id?: number | null;
	/** The article this corrigendum amends. */
	corrigendum_reference_id?: number | null;
}
export interface NuytsiaAuthor {
	id: number;
	name: string;
	article_count: number;
	/** ORCID iD URL, when the author has one. */
	orcid?: string | null;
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

/** A statistic type with its definition, for the statistics table. */
export interface StatisticType {
	id: string;
	name: string;
	description: string;
	order: number;
}

/** A column group in the statistics table, such as Monocotyledons ("Mo"). */
export interface StatisticCategory {
	id: string;
	name: string;
	/** Short heading used in the table header. */
	code: string;
	order: number;
}

/** One count within a row; value is null where no calculation was made. */
export interface StatisticEntry {
	cid: string;
	value: number | null;
}

/** One row of the statistics table: a statistic and its count per category. */
export interface StatisticRow {
	id: string;
	entries: StatisticEntry[];
}

/** The statistics table for one year. */
export interface StatisticsYear {
	year: number;
	types: StatisticType[];
	categories: StatisticCategory[];
	data: StatisticRow[];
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
	/** Whether the account may sign in. */
	is_enabled: boolean;
	/** Group accounts are held by an organisation rather than a person. */
	is_group: boolean;
	group_name: string | null;
	/** The role the person asked for when signing up. */
	requested_role: Role | null;
	signed_up_on: string | null;
	last_seen_on: string | null;
	/** Set once an administrator has reviewed the requested role. */
	role_reviewed_on: string | null;
	telephone: string | null;
	address: UserAddress | null;
	/** Whether a security question and answer are recorded. Never the values. */
	has_security_question: boolean;
	/** Full name of the administrator who created the account, if one did. */
	added_by: string | null;
	added_on: string | null;
	/** Full name of the administrator who last changed the account. */
	updated_by: string | null;
	updated_on: string | null;
	emails: UserEmail[];
	/** Renewal date and fee for paying accounts. */
	renew_on: string | null;
	renew_amount: number | null;
}

export interface UserAddress {
	street1: string | null;
	street2: string | null;
	suburb: string | null;
	state: string | null;
	postal_code: string | null;
	country: string | null;
}

export interface UserEmail {
	id: number;
	email_address: string;
	is_primary: boolean;
	/** Null until the address has been confirmed by link. */
	confirmed_on: string | null;
}

/**
 * A notice shown to every visitor while it is in effect, such as planned
 * downtime. The API returns only notices whose period includes the current time.
 */
/** Headline counts quoted in the search introductions. */
export interface SiteMetrics {
	/** Herbarium specimen records. */
	specimen_count: number;
	/** Plant and fungus names in the census, at species rank and below. */
	census_count: number;
}

export interface SiteNotice {
	title: string;
	content: string;
	/** ISO 8601 date and time with offset. */
	start: string;
	/** ISO 8601 date and time with offset, or null for no end. */
	end: string | null;
}
