import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { SiteMetrics, SiteNotice } from "@/shared/types";

export const siteService = {
	getNotices: (): Promise<SiteNotice[]> =>
		apiClient.get<SiteNotice[]>(ENDPOINTS.SITE.NOTICES),
	getMetrics: (): Promise<SiteMetrics> =>
		apiClient.get<SiteMetrics>(ENDPOINTS.SITE.METRICS),
};
