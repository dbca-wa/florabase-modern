import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { SiteNotice } from "@/shared/types";

export const siteService = {
	getNotices: (): Promise<SiteNotice[]> =>
		apiClient.get<SiteNotice[]>(ENDPOINTS.SITE.NOTICES),
};
