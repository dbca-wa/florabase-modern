import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import { specimens } from "../fixtures/specimens";
import { paginate, readPageParams, matchesSearch } from "../helpers";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

export const specimensHandlers = [
	http.get(url(ENDPOINTS.SPECIMENS.SEARCH), ({ request }) => {
		const requestUrl = new URL(request.url);
		const search = requestUrl.searchParams.get("search");
		const nameId = requestUrl.searchParams.get("name_id");
		const { page, pageSize } = readPageParams(requestUrl);

		let filtered = specimens.filter((s) =>
			matchesSearch(s, search, ["name", "collector", "locality"])
		);
		if (nameId) {
			filtered = filtered.filter((s) => s.name_id === Number(nameId));
		}
		return HttpResponse.json(paginate(filtered, page, pageSize));
	}),

	http.get(url("/specimens/:id"), ({ params }) => {
		const specimen = specimens.find((s) => s.id === Number(params.id));
		if (!specimen) {
			return HttpResponse.json(
				{ detail: "Specimen not found" },
				{ status: 404 }
			);
		}
		return HttpResponse.json(specimen);
	}),
];
