import { useQuery } from "@tanstack/react-query";
import type { NameSearchParams } from "@/shared/types";
import { namesService } from "../services/names.service";

// Query-key factory for taxon-name queries. Keeping keys in one place keeps
// cache reads, invalidations, and prefetches consistent.
export const namesKeys = {
	all: ["names"] as const,
	searches: () => [...namesKeys.all, "search"] as const,
	search: (params: NameSearchParams) =>
		[...namesKeys.searches(), params] as const,
	currentLists: () => [...namesKeys.all, "current"] as const,
	current: (params: NameSearchParams) =>
		[...namesKeys.currentLists(), params] as const,
	details: () => [...namesKeys.all, "detail"] as const,
	detail: (id: string | number) => [...namesKeys.details(), id] as const,
	profiles: () => [...namesKeys.all, "profile"] as const,
	profile: (id: string | number) => [...namesKeys.profiles(), id] as const,
	familyLetters: () => [...namesKeys.all, "family-letters"] as const,
	families: (letter: string) => [...namesKeys.all, "families", letter] as const,
	children: (id: string | number) =>
		[...namesKeys.all, "children", id] as const,
	currency: (id: string | number) =>
		[...namesKeys.all, "currency", id] as const,
	areas: () => [...namesKeys.all, "areas"] as const,
	photos: (id: string | number) => [...namesKeys.all, "photos", id] as const,
	mapFeatures: (id: string | number) =>
		[...namesKeys.all, "map-features", id] as const,
	mapPoints: (id: string | number) =>
		[...namesKeys.all, "map-points", id] as const,
};

const FIVE_MINUTES = 5 * 60 * 1000;
const TEN_MINUTES = 10 * 60 * 1000;

/** Search names against the advanced-search filters. */
export const useNameSearch = (params: NameSearchParams) =>
	useQuery({
		queryKey: namesKeys.search(params),
		queryFn: () => namesService.search(params),
		staleTime: FIVE_MINUTES,
	});

/** List currently accepted names. */
export const useCurrentNames = (params: NameSearchParams = {}) =>
	useQuery({
		queryKey: namesKeys.current(params),
		queryFn: () => namesService.getCurrent(params),
		staleTime: FIVE_MINUTES,
	});

/** Fetch a single name, skipping the request until an id is available. */
export const useName = (id: string | number | undefined) =>
	useQuery({
		queryKey: namesKeys.detail(id ?? ""),
		queryFn: () => namesService.getById(id as string | number),
		enabled: !!id,
		staleTime: FIVE_MINUTES,
	});

/** Fetch the aggregated taxon profile for a name. */
export const useTaxonProfile = (id: string | number | undefined) =>
	useQuery({
		queryKey: namesKeys.profile(id ?? ""),
		queryFn: () => namesService.getProfile(id as string | number),
		enabled: !!id,
		staleTime: FIVE_MINUTES,
	});

/** Letters that start at least one family name. */
export const useFamilyLetters = () =>
	useQuery({
		queryKey: namesKeys.familyLetters(),
		queryFn: () => namesService.getFamilyLetters(),
		staleTime: TEN_MINUTES,
	});

/** Families beginning with a letter. */
export const useFamilies = (letter: string | undefined) =>
	useQuery({
		queryKey: namesKeys.families(letter ?? ""),
		queryFn: () => namesService.getFamilies(letter as string),
		enabled: !!letter,
		staleTime: TEN_MINUTES,
	});

/** Areas for the distribution filter of the advanced search. */
export const useAreas = () =>
	useQuery({
		queryKey: namesKeys.areas(),
		queryFn: () => namesService.getAreas(),
		staleTime: TEN_MINUTES,
	});
/** A name and the names directly beneath it. */
export const useNameChildren = (id: string | number | undefined) =>
	useQuery({
		queryKey: namesKeys.children(id ?? ""),
		queryFn: () => namesService.getChildren(id as string | number),
		enabled: !!id,
		staleTime: TEN_MINUTES,
	});

/** A name with its currency cross-references. */
export const useNameCurrency = (id: string | number | undefined) =>
	useQuery({
		queryKey: namesKeys.currency(id ?? ""),
		queryFn: () => namesService.getCurrency(id as string | number),
		enabled: !!id,
		staleTime: FIVE_MINUTES,
	});
/** A name and its photographs. */
export const useNamePhotos = (id: string | number | undefined) =>
	useQuery({
		queryKey: namesKeys.photos(id ?? ""),
		queryFn: () => namesService.getPhotos(id as string | number),
		enabled: !!id,
		staleTime: FIVE_MINUTES,
	});

/** Specimen points for a species map. */
export const useMapFeatures = (
	id: string | number | undefined,
	enabled = true
) =>
	useQuery({
		queryKey: namesKeys.mapFeatures(id ?? ""),
		queryFn: () => namesService.getMapFeatures(id as string | number),
		enabled: !!id && enabled,
		staleTime: FIVE_MINUTES,
	});

/** Weighted specimen points for a genus or higher map. */
export const useMapPoints = (id: string | number | undefined, enabled = true) =>
	useQuery({
		queryKey: namesKeys.mapPoints(id ?? ""),
		queryFn: () => namesService.getMapPoints(id as string | number),
		enabled: !!id && enabled,
		staleTime: FIVE_MINUTES,
	});
