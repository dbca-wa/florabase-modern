// Feature-local types for taxon search and browse.
//
// Domain and contract types live in @/shared/types; this file only holds shapes
// that are specific to how the search UI collects and passes around input.

/** Field values collected by the advanced name-search form. */
export interface AdvancedSearchValues {
	search: string;
	family: string;
	genus: string;
	species: string;
	infraspecies: string;
	author: string;
	vernacular: string;
	conservation_code: string;
	current_only: boolean;
}
