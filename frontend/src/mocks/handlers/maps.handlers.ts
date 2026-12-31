import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import type { RegionLayer } from "@/shared/types";
import { regionCollections } from "../fixtures";

export const mapsHandlers = [
	http.get(
		`${API_CONFIG.BASE_URL}${ENDPOINTS.MAPS.REGIONS(":layer")}`,
		({ params }) => {
			const layer = String(params.layer).toUpperCase() as RegionLayer;
			const collection = regionCollections[layer];
			if (!collection) {
				return HttpResponse.json(
					{ detail: "Unknown region layer." },
					{ status: 404 }
				);
			}
			return HttpResponse.json(collection);
		}
	),
];
