import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { RegionCollection, RegionLayer } from "@/shared/types";

export const mapsService = {
	/** Outlines of the IBRA or IMCRA areas that overlap the state. */
	getRegions: (layer: RegionLayer): Promise<RegionCollection> =>
		apiClient.get<RegionCollection>(ENDPOINTS.MAPS.REGIONS(layer)),
};
