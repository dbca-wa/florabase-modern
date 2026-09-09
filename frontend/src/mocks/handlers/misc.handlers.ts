import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import { mockUsers } from "../fixtures/users";
import { paginate, readPageParams } from "../helpers";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

// Keys, projects, help feedback, account, and admin. These return minimal but
// correctly shaped data so the corresponding pages can render and submit.
export const miscHandlers = [
	// Keys
	http.get(url(ENDPOINTS.KEYS.LIST), () =>
		HttpResponse.json([
			{
				id: 1,
				title: "Key to the genera of Western Australia",
				taxon: "wa-genera",
			},
			{ id: 2, title: "Key to Acacia", taxon: "Acacia" },
		])
	),
	http.get(url("/keys/taxon/:taxon"), ({ params }) =>
		HttpResponse.json([
			{
				id: 1,
				title: `Key to ${String(params.taxon)}`,
				taxon: String(params.taxon),
				description: "Interactive identification key.",
			},
		])
	),
	http.get(url(ENDPOINTS.KEYS.WA_GENERA), () =>
		HttpResponse.json({ id: 1, title: "Key to WA Genera", leads: [] })
	),

	// Projects
	http.get(url(ENDPOINTS.PROJECTS.LIST), () =>
		HttpResponse.json([
			{ slug: "brixton", title: "Brixton Street Wetlands" },
			{ slug: "swan-weeds", title: "Swan Region Weeds" },
		])
	),

	// Help feedback
	http.post(url(ENDPOINTS.HELP.FIX_NAME), () =>
		HttpResponse.json({ detail: "Feedback received" }, { status: 201 })
	),
	http.post(url(ENDPOINTS.HELP.CONTACT), () =>
		HttpResponse.json({ detail: "Message sent" }, { status: 201 })
	),

	// Account
	http.get(url(ENDPOINTS.ACCOUNT.DETAIL), () =>
		HttpResponse.json(mockUsers[0])
	),
	http.post(url(ENDPOINTS.ACCOUNT.EMAIL), () =>
		HttpResponse.json(
			{ detail: "Confirmation email sent to the new address." },
			{ status: 201 }
		)
	),
	http.post(url(ENDPOINTS.ACCOUNT.PASSWORD), () =>
		HttpResponse.json({ detail: "Password updated." })
	),

	// Admin
	http.get(url(ENDPOINTS.ADMIN.USERS), ({ request }) => {
		const { page, pageSize } = readPageParams(new URL(request.url));
		return HttpResponse.json(paginate(mockUsers, page, pageSize));
	}),
	http.get(url("/admin/users/:id"), ({ params }) => {
		const user = mockUsers.find((u) => u.id === Number(params.id));
		if (!user) {
			return HttpResponse.json({ detail: "User not found" }, { status: 404 });
		}
		return HttpResponse.json(user);
	}),
	http.get(url(ENDPOINTS.ADMIN.PENDING_REGISTRATIONS), () =>
		HttpResponse.json(paginate([mockUsers[0]], 1, 20))
	),
	http.get(url(ENDPOINTS.ADMIN.RENEWALS), () =>
		HttpResponse.json(
			paginate(
				mockUsers.filter((u) => u.subscription),
				1,
				20
			)
		)
	),
];
