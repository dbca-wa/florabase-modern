// Public surface of the taxa feature: services, data hooks, and search schema.

export { namesService } from "./services/names.service";
export { specimensService } from "./services/specimens.service";

export {
	useNameSearch,
	useCurrentNames,
	useName,
	useTaxonProfile,
	namesKeys,
} from "./hooks/useNames";
export {
	useSpecimenSearch,
	useSpecimen,
	specimensKeys,
} from "./hooks/useSpecimens";

export {
	advancedSearchSchema,
	advancedSearchDefaults,
	searchValuesToParams,
	paramsToSearchParams,
	type AdvancedSearchInput,
	type AdvancedSearchOutput,
} from "./schemas/search.schema";

export type { AdvancedSearchValues } from "./types";
