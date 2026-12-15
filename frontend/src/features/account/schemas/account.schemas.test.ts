import { describe, expect, it } from "vitest";
import { addEmailSchema, changePasswordSchema } from ".";

const firstMessage = (
	result: { error?: { issues: { path: PropertyKey[]; message: string }[] } },
	field: string
) => result.error?.issues.find((issue) => issue.path[0] === field)?.message;

describe("addEmailSchema", () => {
	it("accepts a confirmed new address", () => {
		expect(
			addEmailSchema.safeParse({
				password: "Example-pass1",
				newEmailAddress: "new@example.com",
				newEmailAddressConfirmation: "new@example.com",
			}).success
		).toBe(true);
	});

	it("needs the confirmation to match", () => {
		const result = addEmailSchema.safeParse({
			password: "Example-pass1",
			newEmailAddress: "new@example.com",
			newEmailAddressConfirmation: "other@example.com",
		});
		expect(firstMessage(result, "newEmailAddressConfirmation")).toBe(
			"The confirmation email address must match your chosen email address."
		);
	});

	it("rejects an address that is not an email address", () => {
		const result = addEmailSchema.safeParse({
			password: "Example-pass1",
			newEmailAddress: "not-an-address",
			newEmailAddressConfirmation: "not-an-address",
		});
		expect(firstMessage(result, "newEmailAddress")).toBe(
			"This value does not seem to be a valid email address."
		);
	});
});

describe("changePasswordSchema", () => {
	it("accepts an old password of any length", () => {
		expect(
			changePasswordSchema.safeParse({
				oldPassword: "old",
				newPassword: "New-pass1",
				newPasswordConfirmation: "New-pass1",
			}).success
		).toBe(true);
	});

	it("needs the new password confirmed", () => {
		const result = changePasswordSchema.safeParse({
			oldPassword: "old",
			newPassword: "New-pass1",
			newPasswordConfirmation: "New-pass2",
		});
		expect(firstMessage(result, "newPasswordConfirmation")).toBe(
			"The confirmation password must match the password."
		);
	});

	it("needs a strong new password", () => {
		const result = changePasswordSchema.safeParse({
			oldPassword: "old",
			newPassword: "weakpassword",
			newPasswordConfirmation: "weakpassword",
		});
		expect(firstMessage(result, "newPassword")).toMatch(/at least 1/);
	});
});
