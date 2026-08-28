import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { KeyListItem, WaGeneraKey } from "../types";

export const keysService = {
	list: (): Promise<KeyListItem[]> =>
		apiClient.get<KeyListItem[]>(ENDPOINTS.KEYS.LIST),

	byTaxon: (taxon: string): Promise<KeyListItem[]> =>
		apiClient.get<KeyListItem[]>(ENDPOINTS.KEYS.BY_TAXON(taxon)),

	getWaGenera: (): Promise<WaGeneraKey> =>
		apiClient.get<WaGeneraKey>(ENDPOINTS.KEYS.WA_GENERA),
};
