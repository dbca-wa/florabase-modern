import { http, HttpResponse } from "msw";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";
import {
	fixNameSchema,
	forgottenSchema,
	isMailTopic,
	mailSchema,
	resetPasswordSchema,
} from "@/features/help/schemas/help.schemas";
import { curatedKeys } from "../fixtures/keys";
import { mockUsers } from "../fixtures/users";
import type { AccountUser, Role } from "@/shared/types";
import {
	notFound,
	paginate,
	readPageParams,
	requireRole,
	validationErrors,
} from "../helpers";
import { tokenise } from "../search";
import { currentMockUser } from "./auth.handlers";

const ADMIN_ROLES: Role[] = ["manager", "admin"];
const ACCOUNT_ROLES: Role[] = ["user", "specimen_basic", "specimen"];

/** The name an account sorts by: the group name, or the surname. */
const surnameKey = (user: AccountUser): string =>
	(user.is_group ? user.group_name : user.last_name) ?? "";

const sortByName = (users: AccountUser[]): AccountUser[] =>
	[...users].sort((a, b) =>
		`${surnameKey(a)} ${a.first_name ?? ""}`.localeCompare(
			`${surnameKey(b)} ${b.first_name ?? ""}`,
			"en-AU"
		)
	);

const userFields = (user: AccountUser): string[] =>
	[
		user.username,
		user.first_name,
		user.last_name,
		user.group_name,
		user.telephone,
		user.address?.suburb,
		user.address?.state,
		user.address?.postal_code,
		user.address?.country,
		...user.emails.map((e) => e.email_address),
	].filter((v): v is string => Boolean(v));

const url = (path: string) => `${API_CONFIG.BASE_URL}${path}`;

// Keys, projects, help feedback, account, and admin. These return minimal but
// correctly shaped data so the corresponding pages can render and submit.
export const miscHandlers = [
	// Keys
	http.get(url(ENDPOINTS.KEYS.LIST), () => HttpResponse.json(curatedKeys)),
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

	// Help forms: validated as the original forms are, then acknowledged. No
	// email is sent.
	http.post(url(ENDPOINTS.HELP.FIX_NAME), async ({ request }) => {
		const { name_id, ...values } = (await request.json()) as Record<
			string,
			unknown
		>;
		const errors = validationErrors(fixNameSchema, values);
		if (errors) return HttpResponse.json(errors, { status: 400 });
		if (!name_id) return notFound("Name");
		return HttpResponse.json(
			{ detail: "Correction received" },
			{ status: 201 }
		);
	}),
	http.post(url(ENDPOINTS.HELP.MAIL), async ({ request }) => {
		const { id, ...values } = (await request.json()) as Record<string, unknown>;
		if (typeof id !== "string" || !isMailTopic(id)) return notFound("Topic");
		const errors = validationErrors(mailSchema, values);
		if (errors) return HttpResponse.json(errors, { status: 400 });
		return HttpResponse.json({ detail: "Message sent" }, { status: 201 });
	}),
	http.post(url(ENDPOINTS.HELP.FORGOTTEN), async ({ request }) => {
		const values = (await request.json()) as Record<string, unknown>;
		const errors = validationErrors(forgottenSchema, values);
		if (errors) return HttpResponse.json(errors, { status: 400 });
		if (values.username === "unknown") return notFound("Account");
		const timeoutMinutes = 60;
		return HttpResponse.json({
			detail: "Reset instructions sent",
			timeout_minutes: timeoutMinutes,
			expires_at: new Date(Date.now() + timeoutMinutes * 60000).toISOString(),
		});
	}),
	http.post(url(ENDPOINTS.HELP.FORGOTTEN_RESET), async ({ request }) => {
		const { hash, ...values } = (await request.json()) as Record<
			string,
			unknown
		>;
		const errors = validationErrors(resetPasswordSchema, values);
		if (errors) return HttpResponse.json(errors, { status: 400 });
		if (!hash || hash === "expired") return notFound("Reset request");
		return HttpResponse.json({ detail: "Password reset" });
	}),
	// Account
	http.get(url(ENDPOINTS.ACCOUNT.DETAIL), () => {
		const denied = requireRole(ACCOUNT_ROLES);
		if (denied) return denied;
		return HttpResponse.json(currentMockUser());
	}),
	http.post(url(ENDPOINTS.ACCOUNT.EMAIL), () =>
		HttpResponse.json(
			{ detail: "Confirmation email sent to the new address." },
			{ status: 201 }
		)
	),
	http.post(url(ENDPOINTS.ACCOUNT.PASSWORD), () =>
		HttpResponse.json({ detail: "Password updated." })
	),

	// Admin: managers and administrators only.
	http.get(url(ENDPOINTS.ADMIN.USER_LETTERS), () => {
		const denied = requireRole(ADMIN_ROLES);
		if (denied) return denied;
		const letters = new Set(mockUsers.map((u) => surnameKey(u).charAt(0)));
		return HttpResponse.json([...letters].sort());
	}),
	http.get(url(ENDPOINTS.ADMIN.USER_SEARCH), ({ request }) => {
		const denied = requireRole(ADMIN_ROLES);
		if (denied) return denied;
		const requestUrl = new URL(request.url);
		const { page, pageSize } = readPageParams(requestUrl);
		const q = requestUrl.searchParams.get("q");
		const found = sortByName(
			mockUsers.filter((u) =>
				tokenise(q).every((token) =>
					userFields(u).some((field) =>
						field.toLowerCase().includes(token.toLowerCase())
					)
				)
			)
		);
		return HttpResponse.json(paginate(found, page, pageSize));
	}),
	http.get(url(ENDPOINTS.ADMIN.USERS), ({ request }) => {
		const denied = requireRole(ADMIN_ROLES);
		if (denied) return denied;
		const requestUrl = new URL(request.url);
		const { page, pageSize } = readPageParams(requestUrl);
		const letter = requestUrl.searchParams.get("letter")?.toLowerCase();
		const found = sortByName(
			mockUsers.filter(
				(u) => !letter || surnameKey(u).toLowerCase().startsWith(letter)
			)
		);
		return HttpResponse.json(paginate(found, page, pageSize));
	}),
	http.post(url("/admin/users/:id/toggle-disabled"), ({ params }) => {
		const denied = requireRole(ADMIN_ROLES);
		if (denied) return denied;
		const user = mockUsers.find((u) => u.id === Number(params.id));
		if (!user) return notFound("User");
		user.is_enabled = !user.is_enabled;
		return HttpResponse.json(user);
	}),
	http.get(url("/admin/users/:id"), ({ params }) => {
		const denied = requireRole(ADMIN_ROLES);
		if (denied) return denied;
		const user = mockUsers.find((u) => u.id === Number(params.id));
		return user ? HttpResponse.json(user) : notFound("User");
	}),
	// Confirmed sign-ups that asked for specimen access and are not yet reviewed.
	http.get(url(ENDPOINTS.ADMIN.PENDING_REGISTRATIONS), () => {
		const denied = requireRole(ADMIN_ROLES);
		if (denied) return denied;
		const pending = sortByName(
			mockUsers.filter(
				(u) =>
					(u.requested_role === "specimen" ||
						u.requested_role === "specimen_basic") &&
					u.role_reviewed_on === null &&
					u.emails.some((e) => e.confirmed_on !== null)
			)
		);
		return HttpResponse.json(paginate(pending, 1, 20));
	}),
	// Paying, enabled accounts whose renewal falls within the next month.
	http.get(url(ENDPOINTS.ADMIN.RENEWALS), () => {
		const denied = requireRole(ADMIN_ROLES);
		if (denied) return denied;
		const horizon = new Date();
		horizon.setMonth(horizon.getMonth() + 1);
		const due = mockUsers
			.filter(
				(u) =>
					u.renew_on !== null &&
					u.renew_amount !== null &&
					u.is_enabled &&
					new Date(u.renew_on) < horizon
			)
			.sort((a, b) => (a.renew_on ?? "").localeCompare(b.renew_on ?? ""));
		return HttpResponse.json(paginate(due, 1, 20));
	}),
];
