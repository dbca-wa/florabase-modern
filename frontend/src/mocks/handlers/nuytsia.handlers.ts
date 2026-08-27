import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import type { NuytsiaHome } from "@/shared/types";
import {
	nuytsiaVolumes,
	nuytsiaIssues,
	nuytsiaArticles,
	nuytsiaAuthors,
} from "../fixtures/nuytsia";
import { paginate, readPageParams, matchesSearch } from "../helpers";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

const currentIssue = () =>
	[...nuytsiaIssues].sort((a, b) =>
		(b.published_date ?? "").localeCompare(a.published_date ?? "")
	)[0] ?? null;

export const nuytsiaHandlers = [
	http.get(url(ENDPOINTS.NUYTSIA.HOME), () => {
		const home: NuytsiaHome = {
			current_issue: currentIssue(),
			volumes: nuytsiaVolumes,
		};
		return HttpResponse.json(home);
	}),

	http.get(url(ENDPOINTS.NUYTSIA.CURRENT_ISSUE), () =>
		HttpResponse.json(currentIssue())
	),

	http.get(url(ENDPOINTS.NUYTSIA.ISSUES), ({ request }) => {
		const { page, pageSize } = readPageParams(new URL(request.url));
		return HttpResponse.json(paginate(nuytsiaIssues, page, pageSize));
	}),

	http.get(url(ENDPOINTS.NUYTSIA.AUTHORS), () =>
		HttpResponse.json(nuytsiaAuthors)
	),

	http.get(url(ENDPOINTS.NUYTSIA.SEARCH), ({ request }) => {
		const requestUrl = new URL(request.url);
		const search = requestUrl.searchParams.get("search");
		const { page, pageSize } = readPageParams(requestUrl);
		const filtered = nuytsiaArticles.filter((a) =>
			matchesSearch(a, search, ["title", "abstract"])
		);
		return HttpResponse.json(paginate(filtered, page, pageSize));
	}),

	http.get(url("/nuytsia/issues/:id"), ({ params }) => {
		const issue = nuytsiaIssues.find((i) => i.id === Number(params.id));
		if (!issue) {
			return HttpResponse.json({ detail: "Issue not found" }, { status: 404 });
		}
		return HttpResponse.json({
			issue,
			articles: nuytsiaArticles.filter((a) => a.issue_id === issue.id),
		});
	}),

	http.get(url("/nuytsia/articles/:id"), ({ params }) => {
		const article = nuytsiaArticles.find((a) => a.id === Number(params.id));
		if (!article) {
			return HttpResponse.json(
				{ detail: "Article not found" },
				{ status: 404 }
			);
		}
		return HttpResponse.json(article);
	}),
];
