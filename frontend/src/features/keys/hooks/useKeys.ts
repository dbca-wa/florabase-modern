import { useQuery } from "@tanstack/react-query";
import { keysService } from "../services/keys.service";

export const keysKeys = {
	all: ["keys"] as const,
	list: () => [...keysKeys.all, "list"] as const,
	byTaxon: (taxon: string) => [...keysKeys.all, "taxon", taxon] as const,
	waGenera: () => [...keysKeys.all, "wa-genera"] as const,
};

const STALE_TIME = 10 * 60 * 1000;

export const useKeys = () =>
	useQuery({
		queryKey: keysKeys.list(),
		queryFn: keysService.list,
		staleTime: STALE_TIME,
	});

export const useKeysByTaxon = (taxon: string | undefined) =>
	useQuery({
		queryKey: keysKeys.byTaxon(taxon ?? ""),
		queryFn: () => keysService.byTaxon(taxon as string),
		enabled: !!taxon,
		staleTime: STALE_TIME,
	});

export const useWaGeneraKey = () =>
	useQuery({
		queryKey: keysKeys.waGenera(),
		queryFn: keysService.getWaGenera,
		staleTime: STALE_TIME,
	});
