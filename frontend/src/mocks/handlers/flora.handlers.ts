import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import { floraStatistics } from "../fixtures/flora";
import { inFocusPosts, inFocusTags } from "../fixtures/in-focus";
import { statisticsYears } from "../fixtures/statistics";
import { notFound, paginate, readPageParams } from "../helpers";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

export const floraHandlers = [
	// Newest first, optionally filtered by `tag`. List items carry no body.
	http.get(url(ENDPOINTS.IN_FOCUS.LIST), ({ request }) => {
		const requestUrl = new URL(request.url);
		const { page, pageSize } = readPageParams(requestUrl);
		const tag = requestUrl.searchParams.get("tag");
		const posts = inFocusPosts
			.filter((post) => !tag || post.tags.some((t) => t.slug === tag))
			.sort((a, b) => b.published_at.localeCompare(a.published_at))
			.map((post) => ({ ...post, html: null }));
		return HttpResponse.json(paginate(posts, page, pageSize));
	}),

	http.get(url(ENDPOINTS.IN_FOCUS.TAGS), () => HttpResponse.json(inFocusTags)),

	http.get(url("/in-focus/:id"), ({ params }) => {
		const post = inFocusPosts.find((p) => p.id === params.id);
		if (!post) {
			return HttpResponse.json({ detail: "Post not found" }, { status: 404 });
		}
		return HttpResponse.json(post);
	}),

	http.get(url(ENDPOINTS.STATISTICS.SUMMARY), () =>
		HttpResponse.json(floraStatistics)
	),
	http.get(url(ENDPOINTS.STATISTICS.YEARS), () =>
		HttpResponse.json(statisticsYears.map((s) => s.year).sort())
	),
	http.get(url("/statistics/:year"), ({ params }) => {
		const table = statisticsYears.find((s) => s.year === Number(params.year));
		return table ? HttpResponse.json(table) : notFound("Statistics");
	}),
];
