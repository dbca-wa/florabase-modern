import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { setMockUser } from "@/mocks/handlers";
import { adminService } from "./admin.service";

describe("adminService", () => {
	beforeEach(() => setMockUser("quincey.otto"));
	afterEach(() => setMockUser(null));

	it("lists users (paginated)", async () => {
		const page = await adminService.listUsers();
		expect(page).toHaveProperty("results");
		expect(page.results.length).toBeGreaterThan(0);
	});

	it("lists the users filed under a letter", async () => {
		const page = await adminService.listUsers({ letter: "t" });
		expect(page.results.map((u) => u.username)).toContain("taplow.jed");
		expect(page.results.every((u) => (u.last_name ?? "").startsWith("T"))).toBe(
			true
		);
	});

	it("lists the filing letters", async () => {
		const letters = await adminService.listLetters();
		expect(letters).toContain("T");
		expect(letters).toEqual([...letters].sort());
	});

	it("finds users matching every search word", async () => {
		const page = await adminService.searchUsers("jed taplow");
		expect(page.results.map((u) => u.username)).toEqual(["taplow.jed"]);
	});

	it("lists pending registrations", async () => {
		const page = await adminService.listPendingRegistrations();
		expect(Array.isArray(page.results)).toBe(true);
	});

	it("refuses an unknown pending task", async () => {
		await expect(
			adminService.processPending(5, "promote" as never)
		).rejects.toMatchObject({ status: 400 });
	});

	it("lists renewals", async () => {
		const page = await adminService.listRenewals();
		expect(page.results.every((u) => u.renew_on !== null)).toBe(true);
	});

	it("sends a renewal notice without changing the account", async () => {
		const before = await adminService.getUser(8);
		const after = await adminService.renewalAction(8, "send-notice");
		expect(after.renew_on).toBe(before.renew_on);
	});

	it("forbids ordinary users", async () => {
		setMockUser("taplow.jed");
		await expect(adminService.listUsers()).rejects.toMatchObject({
			status: 403,
		});
	});

	it("asks anonymous visitors to sign in", async () => {
		setMockUser(null);
		await expect(adminService.listRenewals()).rejects.toMatchObject({
			status: 401,
		});
	});
});
