import { describe, it, expect } from "vitest";
import { afterEach, beforeEach } from "vitest";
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

	it("lists pending registrations", async () => {
		const page = await adminService.listPendingRegistrations();
		expect(Array.isArray(page.results)).toBe(true);
	});

	it("lists renewals", async () => {
		const page = await adminService.listRenewals();
		expect(page.results.every((u) => u.renew_on !== null)).toBe(true);
	});
});
