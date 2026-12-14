import { afterEach, describe, expect, it } from "vitest";
import type { LoaderFunctionArgs } from "react-router";
import { rootStore } from "@/app/stores/root.store";
import { setMockUser } from "@/mocks/handlers";
import {
	isAdminRoute,
	isAuthRoute,
	isProtectedRoute,
	isPublicRoute,
	rootAuthGuard,
} from "./auth.guards";

const visit = async (path: string, username: string | null) => {
	setMockUser(username);
	rootStore.authStore.reset();
	await rootStore.authStore.initialise();
	const args = {
		request: new Request(`http://localhost${path}`),
		params: {},
	} as unknown as LoaderFunctionArgs;
	const result = (await rootAuthGuard(args)) as Response | null;
	return result?.headers.get("Location") ?? null;
};

describe("route classification", () => {
	it("sorts addresses into public, auth, protected and admin", () => {
		expect(isPublicRoute("/help/glossary")).toBe(true);
		expect(isAuthRoute("/auth/sign-up/confirm")).toBe(true);
		expect(isProtectedRoute("/account-password")).toBe(true);
		expect(isAdminRoute("/admin/users/3")).toBe(true);
		expect(isPublicRoute("/admin/users")).toBe(false);
	});
});

describe("rootAuthGuard", () => {
	afterEach(() => {
		setMockUser(null);
		rootStore.authStore.reset();
	});

	it("sends anonymous visitors to sign in, keeping where they were going", async () => {
		expect(await visit("/account", null)).toBe(
			"/auth/login?returnTo=%2Faccount"
		);
		expect(await visit("/admin/users?letter=t", null)).toBe(
			"/auth/login?returnTo=%2Fadmin%2Fusers%3Fletter%3Dt"
		);
	});

	it("lets signed-in users reach their account", async () => {
		expect(await visit("/account", "bramley.wren")).toBeNull();
	});

	it("forbids the administration pages to ordinary users", async () => {
		expect(await visit("/admin/users", "taplow.jed")).toBe("/403");
	});

	it("lets managers and administrators administer users", async () => {
		expect(await visit("/admin/users", "brindle.milo")).toBeNull();
		expect(await visit("/admin/renewals", "quincey.otto")).toBeNull();
	});

	it("keeps the specimen search for specimen roles", async () => {
		expect(await visit("/search/specimen", "bramley.wren")).toBe("/403");
		expect(await visit("/search/specimen", "taplow.jed")).toBeNull();
	});

	it("still shows sign in to signed-in users, as the original does", async () => {
		expect(await visit("/auth/login", "taplow.jed")).toBeNull();
	});
});
