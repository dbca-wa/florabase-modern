import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import type {
	NuytsiaArticleDetail,
	NuytsiaHome,
	NuytsiaIssue,
	NuytsiaIssueDetail,
	NuytsiaVolumeDetail,
} from "@/shared/types";
import {
	nuytsiaVolumes,
	nuytsiaIssues,
	nuytsiaArticles,
	nuytsiaAuthors,
} from "../fixtures/nuytsia";
import {
	invalidPage,
	notFound,
	pageInRange,
	paginate,
	readPageParams,
} from "../helpers";
import { matchesTokens, text } from "../search";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

const byNewest = (a: NuytsiaIssue, b: NuytsiaIssue) =>
	(b.published_date ?? "").localeCompare(a.published_date ?? "") ||
	b.volume - a.volume ||
	b.number - a.number;

/** The most recently published issue; unpublished issues are not current. */
const currentIssue = (): NuytsiaIssue | null => {
	const today = new Date().toISOString().slice(0, 10);
	const published = nuytsiaIssues
		.filter((i) => i.published_date && i.published_date <= today)
		.sort(byNewest);
	return published[0] ?? [...nuytsiaIssues].sort(byNewest)[0] ?? null;
};

const issueDetail = (issue: NuytsiaIssue): NuytsiaIssueDetail | null => {
	const volume = nuytsiaVolumes.find((v) => v.id === issue.volume_id);
	if (!volume) return null;
	return {
		issue,
		volume,
		articles: nuytsiaArticles.filter((a) => a.issue_id === issue.id),
	};
};

export const nuytsiaHandlers = [
	http.get(url(ENDPOINTS.NUYTSIA.HOME), () => {
		const home: NuytsiaHome = {
			current_issue: currentIssue(),
			volumes: [...nuytsiaVolumes].sort((a, b) => b.number - a.number),
		};
		return HttpResponse.json(home);
	}),

	http.get(url(ENDPOINTS.NUYTSIA.CURRENT_ISSUE), () => {
		const issue = currentIssue();
		const detail = issue ? issueDetail(issue) : null;
		return detail ? HttpResponse.json(detail.issue) : notFound("Issue");
	}),

	http.get(url(ENDPOINTS.NUYTSIA.ISSUES), ({ request }) => {
		const { page, pageSize } = readPageParams(new URL(request.url));
		const sorted = [...nuytsiaIssues].sort(byNewest);
		if (!pageInRange(sorted.length, page, pageSize)) return invalidPage();
		return HttpResponse.json(paginate(sorted, page, pageSize));
	}),

	http.get(url(ENDPOINTS.NUYTSIA.VOLUMES), () =>
		HttpResponse.json([...nuytsiaVolumes].sort((a, b) => b.number - a.number))
	),

	http.get(url("/nuytsia/volumes/:id"), ({ params }) => {
		const volume = nuytsiaVolumes.find((v) => v.id === Number(params.id));
		if (!volume) return notFound("Volume");
		const issues = nuytsiaIssues
			.filter((i) => i.volume_id === volume.id)
			.sort((a, b) =>
				(a.published_date ?? "").localeCompare(b.published_date ?? "")
			)
			.flatMap((issue) => issueDetail(issue) ?? []);
		if (issues.length === 0) return notFound("Volume");
		const body: NuytsiaVolumeDetail = { volume, issues };
		return HttpResponse.json(body);
	}),

	http.get(url(ENDPOINTS.NUYTSIA.AUTHORS), () =>
		HttpResponse.json(
			[...nuytsiaAuthors].sort((a, b) => a.name.localeCompare(b.name))
		)
	),

	http.get(url(ENDPOINTS.NUYTSIA.SEARCH), ({ request }) => {
		const requestUrl = new URL(request.url);
		const { searchParams } = requestUrl;
		const { page, pageSize } = readPageParams(requestUrl);
		const free = searchParams.get("search");
		const year = searchParams.get("year");
		const volume = searchParams.get("volume");
		const part = searchParams.get("part");
		const type = searchParams.get("type");
		const found = nuytsiaArticles
			.filter(
				(a) =>
					matchesTokens(free, [text(a.title), text(a.abstract)]) &&
					matchesTokens(searchParams.get("title"), [text(a.title)]) &&
					matchesTokens(searchParams.get("abstract"), [text(a.abstract)]) &&
					matchesTokens(searchParams.get("author"), a.authors.map(text)) &&
					(!volume || a.volume === Number(volume)) &&
					(!part || a.part === part.replace("-", "&")) &&
					(!year || a.published_date?.startsWith(year)) &&
					(!type || a.article_type === type)
			)
			.sort((a, b) => a.volume - b.volume || a.id - b.id);
		if (!pageInRange(found.length, page, pageSize)) return invalidPage();
		return HttpResponse.json(paginate(found, page, pageSize));
	}),

	http.get(url("/nuytsia/issues/:id"), ({ params }) => {
		const issue = nuytsiaIssues.find((i) => i.id === Number(params.id));
		const detail = issue ? issueDetail(issue) : null;
		return detail ? HttpResponse.json(detail) : notFound("Issue");
	}),

	http.get(url("/nuytsia/articles/:id"), ({ params }) => {
		const article = nuytsiaArticles.find((a) => a.id === Number(params.id));
		const issue = nuytsiaIssues.find((i) => i.id === article?.issue_id);
		const volume = nuytsiaVolumes.find((v) => v.id === issue?.volume_id);
		if (!article || !issue || !volume) return notFound("Article");
		const body: NuytsiaArticleDetail = { article, issue, volume };
		return HttpResponse.json(body);
	}),
];
