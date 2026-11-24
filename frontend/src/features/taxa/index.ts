// Public surface of the taxa feature: services, data hooks, and search schema.

export { namesService } from "./services/names.service";
export { specimensService } from "./services/specimens.service";

export {
	useNameSearch,
	useCurrentNames,
	useName,
	useTaxonProfile,
	useFamilyLetters,
	useFamilies,
	useAreas,
	useNameCurrency,
	useNameChildren,
	useNamePhotos,
	useMapFeatures,
	useMapPoints,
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
	isEmptySearch,
	pageFromParams,
	searchValuesFromParams,
	type AdvancedSearchInput,
	type AdvancedSearchOutput,
} from "./schemas/search.schema";
export { AdvancedSearch, QuickSearch } from "./components/NameSearch";
export { NameCurrency } from "./components/NameCurrency";
export { SpecimenSearch } from "./components/SpecimenSearch";
export { specimenPageFromParams } from "./schemas/specimen-search.schema";
export { FamiliesByLetter, FamilyGenera } from "./components/FamilyBrowse";
export { NameResultTable } from "./components/NameResultTable";
export { ResultPageNav } from "./components/ResultPageNav";
export { RareStatusNote } from "./components/RareStatusNote";
export { CensusName } from "./components/CensusName";
export {
	TaxonProfileView,
	ProfileBreadcrumb,
	ProfileTitle,
} from "./components/TaxonProfile";
export { DistributionMap } from "./components/DistributionMap";
export { PhotoFigures } from "./components/PhotoFigures";
export {
	buildLetterNav,
	hierarchyNav,
	toolbarButtons,
	specimenLink,
	type PageNav,
} from "./utils/browse.utils";
export {
	conservationCodeLabel,
	briefDescription,
	distributionText,
	formatLgaName,
	profileBreadcrumb,
} from "./utils/profile.utils";
