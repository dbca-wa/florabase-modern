import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import { SITE_METRICS, activeNotices } from "../fixtures/site";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

export const siteHandlers = [
	http.get(url(ENDPOINTS.SITE.NOTICES), () =>
		HttpResponse.json(activeNotices())
	),
	http.get(url(ENDPOINTS.SITE.METRICS), () => HttpResponse.json(SITE_METRICS)),
];
