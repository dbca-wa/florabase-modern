import { describe, it, expect } from "vitest";
import { accountService } from "./account.service";

describe("accountService", () => {
	it("returns the current account", async () => {
		const account = await accountService.get();
		expect(account).toHaveProperty("username");
		expect(Array.isArray(account.roles)).toBe(true);
	});

	it("adds an email address", async () => {
		const result = await accountService.addEmail({
			password: "secret",
			email: "new@example.com",
		});
		expect(result.detail).toBeTruthy();
	});

	it("changes the password", async () => {
		const result = await accountService.changePassword({
			old_password: "old",
			new_password: "newpassword1",
		});
		expect(result.detail).toBeTruthy();
	});
});
