import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { CuratedKeyList, NameKeys } from "@/shared/types";
import type { KeyListItem, WaGeneraKey } from "../types";

export const keysService = {
	/** The curated interactive keys and the families with a WAGenera key. */
	list: (): Promise<CuratedKeyList> =>
		apiClient.get<CuratedKeyList>(ENDPOINTS.KEYS.LIST),
	/** The keys attached to a name, with the name itself. */
	byName: (id: string | number): Promise<NameKeys> =>
		apiClient.get<NameKeys>(ENDPOINTS.NAMES.KEYS(id)),
	byTaxon: (taxon: string): Promise<KeyListItem[]> =>
		apiClient.get<KeyListItem[]>(ENDPOINTS.KEYS.BY_TAXON(taxon)),
	getWaGenera: (): Promise<WaGeneraKey> =>
		apiClient.get<WaGeneraKey>(ENDPOINTS.KEYS.WA_GENERA),
};
