import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import type { AccountUser, LoginRequest } from "@/shared/types";
import { mockUsers } from "../fixtures/users";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

// The account the mock currently treats as signed in. Switchable so different
// role states can be exercised during development; null means anonymous,
// which is how every visit starts.
let activeUser: AccountUser | null = null;

export const setMockUser = (username: string | null): void => {
	activeUser = username
		? (mockUsers.find((u) => u.username === username) ?? null)
		: null;
};

/** The account the mock currently treats as signed in, or null. */
export const currentMockUser = (): AccountUser | null => activeUser;

export const authHandlers = [
	http.get(url(ENDPOINTS.AUTH.ME), () => {
		if (!activeUser) {
			return HttpResponse.json(
				{ detail: "Not authenticated" },
				{ status: 401 }
			);
		}
		return HttpResponse.json(activeUser);
	}),

	http.post(url(ENDPOINTS.AUTH.LOGIN), async ({ request }) => {
		const body = (await request.json()) as LoginRequest;
		const matched = mockUsers.find((u) => u.username === body.username);
		if (!matched || !body.password) {
			return HttpResponse.json(
				{ detail: "Invalid username or password" },
				{ status: 401 }
			);
		}
		activeUser = matched;
		return HttpResponse.json(matched);
	}),

	http.post(url(ENDPOINTS.AUTH.LOGOUT), () => {
		activeUser = null;
		return new HttpResponse(null, { status: 204 });
	}),

	http.post(url(ENDPOINTS.AUTH.SIGN_UP), async ({ request }) => {
		const body = (await request.json()) as { email?: string };
		if (!body.email) {
			return HttpResponse.json(
				{ email: ["This field is required."] },
				{ status: 400 }
			);
		}
		return HttpResponse.json(
			{ detail: "Confirmation email sent" },
			{ status: 201 }
		);
	}),

	http.post(url(ENDPOINTS.AUTH.FORGOT_PASSWORD), () =>
		HttpResponse.json({ detail: "Reset instructions sent" })
	),
];
