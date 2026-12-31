import { useQuery } from "@tanstack/react-query";
import { mapsService } from "@/shared/services/maps/maps.service";
import type { RegionLayer } from "@/shared/types";

export const regionKeys = {
	layer: (layer: RegionLayer) => ["map-regions", layer] as const,
};

/** Bioregion outlines for a map layer; they change only with a new boundary release. */
export const useRegionGeometry = (layer: RegionLayer) =>
	useQuery({
		queryKey: regionKeys.layer(layer),
		queryFn: () => mapsService.getRegions(layer),
		staleTime: 10 * 60 * 1000,
	});
