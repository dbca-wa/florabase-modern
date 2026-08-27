import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import { inFocusPosts, floraStatistics } from "../fixtures/flora";
import { paginate, readPageParams } from "../helpers";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

export const floraHandlers = [
	http.get(url(ENDPOINTS.IN_FOCUS.LIST), ({ request }) => {
		const { page, pageSize } = readPageParams(new URL(request.url));
		return HttpResponse.json(paginate(inFocusPosts, page, pageSize));
	}),

	http.get(url("/in-focus/:id"), ({ params }) => {
		const post = inFocusPosts.find((p) => p.id === Number(params.id));
		if (!post) {
			return HttpResponse.json({ detail: "Post not found" }, { status: 404 });
		}
		return HttpResponse.json(post);
	}),

	http.get(url(ENDPOINTS.STATISTICS.SUMMARY), () =>
		HttpResponse.json(floraStatistics)
	),
];
