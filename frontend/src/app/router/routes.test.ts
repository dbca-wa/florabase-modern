import { describe, it, expect, vi } from "vitest";
import { matchRoutes, type RouteObject } from "react-router";
import { rootStore } from "@/app/stores/root.store";
import { routes } from "./routes";

/** The route ids matched for a path, from the root down. */
const match = (path: string) => matchRoutes(routes, path) ?? [];
const last = <T>(items: T[], from = 1): T | undefined =>
	items[items.length - from];
const leaf = (path: string) => last(match(path))?.route as RouteObject;

describe("route table", () => {
	it.each([
		"/",
		"/keys",
		"/keys/",
		"/browse/family",
		"/browse/family/",
		"/browse/family/a",
		"/browse/profile/123",
		"/browse/image/123",
		"/search/advanced",
		"/search/quick",
		"/search/current/123",
		"/search/specimen/",
		"/nuytsia",
		"/nuytsia/",
		"/nuytsia/issues/5",
		"/nuytsia/article/5",
		"/statistics",
		"/statistics/",
		"/statistics/2017",
		"/projects",
		"/projects/",
		"/in-focus/tag/plant-of-the-month",
		"/help/",
		"/help/privacy",
		"/help/fixname/85",
		"/help/fixname/complete",
		"/help/mail",
		"/help/mail/complete",
		"/help/forgotten",
		"/help/forgotten/requested",
		"/help/forgotten/reset",
		"/help/forgotten/completed",
		"/admin/users/",
		"/admin/pending-registrations",
		"/admin/search-users",
		"/account",
		"/account-email",
		"/account-password",
		"/docs",
		"/signin",
		"/signup",
		"/signup/complete",
		"/signup-confirm",
	])("resolves %s", (path) => {
		expect(match(path).length).toBeGreaterThan(0);
	});

	it.each(["/400", "/401", "/403", "/404", "/500"])(
		"has a dedicated error route at %s",
		(path) => {
			const route = leaf(path);
			expect(route.path).toBe(path.slice(1));
			expect(route.element).toBeDefined();
		}
	);

	it("sends unknown addresses to the catch-all inside the main layout", () => {
		const matches = match("/no/such/page");
		expect(last(matches)?.route.path).toBe("*");
		expect(matches.some((m) => m.route.element !== undefined)).toBe(true);
	});

	it("keeps error routes and the catch-all under the same layout", () => {
		const layoutOf = (path: string) => last(match(path), 2)?.route;
		expect(layoutOf("/404")).toBe(layoutOf("/no/such/page"));
	});
});

describe("legacy address redirects", () => {
	it.each([
		["/account-password/edit", "/account-password"],
		["/account-email/add", "/account-email"],
		["/browse/photo/42", "/browse/image/42"],
		["/browse/key/42", "/keys/taxon/42"],
	])("redirects %s to %s", async (from, to) => {
		const url = new URL(from, "http://localhost");
		const found = last(match(url.pathname));
		const loader = found?.route.loader as (args: unknown) => Response;
		const response = loader({
			request: new Request(`http://localhost${from}`),
			params: found!.params,
		});
		expect(response.status).toBe(302);
		expect(response.headers.get("Location")).toBe(to);
	});

	it("ends the session before sending /signout to the home page", async () => {
		const endSession = vi
			.spyOn(rootStore.authStore, "endSession")
			.mockResolvedValue();
		const found = last(match("/signout"));
		const loader = found?.route.loader as (args: unknown) => Promise<Response>;
		const response = await loader({
			request: new Request("http://localhost/signout"),
			params: {},
		});
		expect(endSession).toHaveBeenCalledOnce();
		expect(response.status).toBe(302);
		expect(response.headers.get("Location")).toBe("/");
	});
	it("ends the session when a forgotten password is completed", async () => {
		const endSession = vi
			.spyOn(rootStore.authStore, "endSession")
			.mockResolvedValue();
		const found = last(match("/help/forgotten/completed"));
		const loader = found?.route.loader as (args: unknown) => Promise<unknown>;
		const result = await loader({
			request: new Request("http://localhost/help/forgotten/completed"),
			params: {},
		});
		expect(endSession).toHaveBeenCalledOnce();
		expect(result).toBeNull();
	});
});
