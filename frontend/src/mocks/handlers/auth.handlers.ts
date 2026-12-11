import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import type { AccountUser, LoginRequest } from "@/shared/types";
import { signUpSchema } from "@/features/auth/schemas";
import { mockUsers } from "../fixtures/users";
import { notFound, validationErrors } from "../helpers";

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

/** Where the signed-in username is kept so a reload keeps the session, as a cookie would. */
export const MOCK_SESSION_KEY = "florabase-mock-user";

const findUser = (username: string | null): AccountUser | null =>
	username ? (mockUsers.find((u) => u.username === username) ?? null) : null;

const storedUsername = (): string | null => {
	try {
		return globalThis.sessionStorage?.getItem(MOCK_SESSION_KEY) ?? null;
	} catch {
		return null;
	}
};

const storeUsername = (username: string | null): void => {
	try {
		if (username)
			globalThis.sessionStorage?.setItem(MOCK_SESSION_KEY, username);
		else globalThis.sessionStorage?.removeItem(MOCK_SESSION_KEY);
	} catch {
		// Storage can be unavailable, in which case the session lasts until reload.
	}
};

// The account the mock currently treats as signed in. Switchable so different
// role states can be exercised during development; null means anonymous.
let activeUser: AccountUser | null = findUser(storedUsername());

export const setMockUser = (username: string | null): void => {
	activeUser = findUser(username);
	storeUsername(activeUser?.username ?? null);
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
		setMockUser(matched.username);
		return HttpResponse.json(matched);
	}),

	http.post(url(ENDPOINTS.AUTH.LOGOUT), () => {
		setMockUser(null);
		return new HttpResponse(null, { status: 204 });
	}),

	// Validated as the original form is; usernames and addresses already held
	// by an account are refused. No email is sent.
	http.post(url(ENDPOINTS.AUTH.SIGN_UP), async ({ request }) => {
		const body = (await request.json()) as Record<string, unknown>;
		const errors = validationErrors(signUpSchema, body);
		if (errors) return HttpResponse.json(errors, { status: 400 });
		const taken = mockUsers.some(
			(u) =>
				u.username === body.username ||
				u.emails.some((e) => e.email_address === body.emailAddress)
		);
		if (taken) {
			return HttpResponse.json(
				{ emailAddress: ["This email address is unavailable."] },
				{ status: 400 }
			);
		}
		return HttpResponse.json(
			{ detail: "Confirmation email sent" },
			{ status: 201 }
		);
	}),
	// Any code confirms a specimen request except "expired", which has timed out.
	http.post(url(ENDPOINTS.AUTH.SIGN_UP_CONFIRM), async ({ request }) => {
		const { token } = (await request.json()) as { token?: string };
		if (!token || token === "expired") return notFound("Confirmation");
		return HttpResponse.json({
			detail: "Email address confirmed",
			wants_specimen_access: true,
		});
	}),
	http.post(url(ENDPOINTS.AUTH.FORGOT_PASSWORD), () =>
		HttpResponse.json({ detail: "Reset instructions sent" })
	),
];
