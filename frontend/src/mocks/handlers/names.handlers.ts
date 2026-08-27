import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import type { TaxonProfile } from "@/shared/types";
import { names } from "../fixtures/names";
import { descriptions, distributions, specimens } from "../fixtures/specimens";
import { paginate, readPageParams, matchesSearch } from "../helpers";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

export const namesHandlers = [
	http.get(url(ENDPOINTS.NAMES.SEARCH), ({ request }) => {
		const requestUrl = new URL(request.url);
		const search = requestUrl.searchParams.get("search");
		const family = requestUrl.searchParams.get("family");
		const currentOnly = requestUrl.searchParams.get("current_only") === "true";
		const { page, pageSize } = readPageParams(requestUrl);

		let filtered = names.filter((name) =>
			matchesSearch(name, search, ["full_name", "vernacular_name"])
		);
		if (family) {
			filtered = filtered.filter(
				(name) => name.family?.toLowerCase() === family.toLowerCase()
			);
		}
		if (currentOnly) {
			filtered = filtered.filter((name) => name.is_current);
		}

		return HttpResponse.json(paginate(filtered, page, pageSize));
	}),

	http.get(url(ENDPOINTS.NAMES.CURRENT), ({ request }) => {
		const requestUrl = new URL(request.url);
		const { page, pageSize } = readPageParams(requestUrl);
		const current = names.filter((name) => name.is_current);
		return HttpResponse.json(paginate(current, page, pageSize));
	}),

	http.get(url("/names/:id/profile"), ({ params }) => {
		const id = Number(params.id);
		const name = names.find((n) => n.id === id);
		if (!name) {
			return HttpResponse.json({ detail: "Name not found" }, { status: 404 });
		}
		const profile: TaxonProfile = {
			name,
			description: descriptions.find((d) => d.name_id === id) ?? null,
			distribution: distributions.filter((d) => d.name_id === id),
			specimen_count: specimens.filter((s) => s.name_id === id).length,
		};
		return HttpResponse.json(profile);
	}),

	http.get(url("/names/:id"), ({ params }) => {
		const name = names.find((n) => n.id === Number(params.id));
		if (!name) {
			return HttpResponse.json({ detail: "Name not found" }, { status: 404 });
		}
		return HttpResponse.json(name);
	}),
];
