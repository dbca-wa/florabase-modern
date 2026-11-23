import { useQuery } from "@tanstack/react-query";
import type { SpecimenSearchParams } from "@/shared/types";
import { specimensService } from "../services/specimens.service";

// Query-key factory for specimen queries.
export const specimensKeys = {
	all: ["specimens"] as const,
	searches: () => [...specimensKeys.all, "search"] as const,
	search: (params: SpecimenSearchParams) =>
		[...specimensKeys.searches(), params] as const,
	details: () => [...specimensKeys.all, "detail"] as const,
	detail: (id: string | number) => [...specimensKeys.details(), id] as const,
};

const FIVE_MINUTES = 5 * 60 * 1000;

/** Search specimens against collection and taxonomic filters. */
export const useSpecimenSearch = (
	params: SpecimenSearchParams,
	enabled = true
) =>
	useQuery({
		queryKey: specimensKeys.search(params),
		queryFn: () => specimensService.search(params),
		enabled,
		staleTime: FIVE_MINUTES,
	});

/** Fetch a single specimen, skipping the request until an id is available. */
export const useSpecimen = (id: string | number | undefined) =>
	useQuery({
		queryKey: specimensKeys.detail(id ?? ""),
		queryFn: () => specimensService.getById(id as string | number),
		enabled: !!id,
		staleTime: FIVE_MINUTES,
	});
