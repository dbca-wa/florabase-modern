import { describe, it, expect } from "vitest";
import { helpService } from "./help.service";
import { fixNameDefaults } from "../schemas/help.schemas";

// Exercises the help form service against the shared MSW handlers wired in the
// test setup, proving each method matches the backend contract shape.
describe("helpService", () => {
	it("submits a name correction and returns the acknowledgement", async () => {
		const response = await helpService.submitFixName({
			...fixNameDefaults,
			realName: "Jane Botanist",
			email: "jane@example.com",
			reason: "Spelling correction",
			name_id: 85,
		});
		expect(response).toEqual({ detail: "Correction received" });
	});

	it("rejects an invalid correction with field errors", async () => {
		await expect(
			helpService.submitFixName({ ...fixNameDefaults, name_id: 85 })
		).rejects.toMatchObject({
			status: 400,
			fieldErrors: {
				realName: ["Please provide a value for this field."],
				email: ["Please provide a value for this field."],
				reason: ["Please provide a value for this field."],
			},
		});
	});

	it("sends a feedback message", async () => {
		const response = await helpService.submitMail({
			id: "feedback",
			realName: "Jane Botanist",
			email: "jane@example.com",
			message: "Great resource, thank you.",
		});
		expect(response).toEqual({ detail: "Message sent" });
	});

	it("rejects a feedback message on an unknown topic", async () => {
		await expect(
			helpService.submitMail({
				id: "other" as never,
				realName: "Jane Botanist",
				email: "jane@example.com",
				message: "Hello",
			})
		).rejects.toMatchObject({ status: 404 });
	});

	it("registers a password reset request with its expiry", async () => {
		const response = await helpService.requestPasswordReset({
			username: "jbotanist",
			emailAddress: "jane@example.com",
			street1: "1 Example Street",
			securityQuestion: "What was my first pet called?",
			securityAnswer: "A made up answer",
		});
		expect(response.timeout_minutes).toBe(60);
		expect(new Date(response.expires_at).getTime()).toBeGreaterThan(Date.now());
	});

	it("resets a password and rejects an expired request", async () => {
		const values = {
			password: "Correct-horse-1",
			passwordConfirmation: "Correct-horse-1",
		};
		await expect(
			helpService.resetPassword({ ...values, hash: "abc" })
		).resolves.toEqual({ detail: "Password reset" });
		await expect(
			helpService.resetPassword({ ...values, hash: "expired" })
		).rejects.toMatchObject({ status: 404 });
	});
});
