import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { setMockUser } from "@/mocks/handlers";
import { accountService } from "./account.service";

describe("accountService", () => {
	beforeEach(() => setMockUser("taplow.jed"));
	afterEach(() => setMockUser(null));

	it("returns the current account", async () => {
		const account = await accountService.get();
		expect(account.username).toBe("taplow.jed");
		expect(Array.isArray(account.roles)).toBe(true);
	});

	it("adds an email address", async () => {
		const result = await accountService.addEmail({
			password: "Example-pass1",
			newEmailAddress: "new@example.com",
			newEmailAddressConfirmation: "new@example.com",
		});
		expect(result.detail).toBeTruthy();
	});

	it("refuses an address the account already holds", async () => {
		await expect(
			accountService.addEmail({
				password: "Example-pass1",
				newEmailAddress: "taplow.jed@example.com",
				newEmailAddressConfirmation: "taplow.jed@example.com",
			})
		).rejects.toMatchObject({
			status: 400,
			fieldErrors: {
				newEmailAddress: [
					"You have already associated this address with your account.",
				],
			},
		});
	});

	it("returns field errors for an unconfirmed address", async () => {
		await expect(
			accountService.addEmail({
				password: "Example-pass1",
				newEmailAddress: "new@example.com",
				newEmailAddressConfirmation: "other@example.com",
			})
		).rejects.toMatchObject({ status: 400 });
	});

	it("changes the password", async () => {
		const result = await accountService.changePassword({
			oldPassword: "old",
			newPassword: "New-pass1",
			newPasswordConfirmation: "New-pass1",
		});
		expect(result.detail).toBeTruthy();
	});

	it("deletes the account", async () => {
		await expect(accountService.remove()).resolves.toBeFalsy();
	});

	it("refuses anonymous visitors", async () => {
		setMockUser(null);
		await expect(accountService.get()).rejects.toMatchObject({ status: 401 });
	});
});
