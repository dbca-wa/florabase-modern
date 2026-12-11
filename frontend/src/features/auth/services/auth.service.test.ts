import { describe, expect, it } from "vitest";
import { setMockUser } from "@/mocks/handlers";
import { signUpDefaults } from "../schemas";
import { authService } from "./auth.service";

const signUp = {
	...signUpDefaults,
	username: "new.person",
	password: "Example-pass1",
	passwordConfirmation: "Example-pass1",
	givenName: "Jed",
	surname: "TAPLOW",
	emailAddress: "new.person@example.com",
	telephone: "0400 000 000",
	street1: "1 Example Street",
	suburb: "Perth",
	state: "WA",
	postalCode: "6000",
	country: "Australia",
	securityQuestion: "A made-up question?",
	securityAnswer: "A made-up answer",
};

describe("authService", () => {
	it("logs in a known user", async () => {
		const user = await authService.login({
			username: "quincey.otto",
			password: "secret",
		});
		expect(user.username).toBe("quincey.otto");
		expect(user.roles).toContain("admin");
	});

	it("rejects invalid credentials", async () => {
		await expect(
			authService.login({ username: "nobody", password: "" })
		).rejects.toMatchObject({ status: 401 });
	});

	it("returns the current user when signed in", async () => {
		setMockUser("taplow.jed");
		const user = await authService.getCurrentUser();
		expect(user?.username).toBe("taplow.jed");
	});

	it("returns null-ish (401) when anonymous", async () => {
		setMockUser(null);
		await expect(authService.getCurrentUser()).rejects.toMatchObject({
			status: 401,
		});
	});

	it("signs up a new account", async () => {
		const response = await authService.signUp(signUp);
		expect(response.detail).toBeTruthy();
	});

	it("returns field errors for an invalid sign up", async () => {
		await expect(
			authService.signUp({ ...signUp, givenName: "", surname: "" })
		).rejects.toMatchObject({
			status: 400,
			fieldErrors: {
				givenName: ["Your given name must be provided for personal accounts."],
			},
		});
	});

	it("refuses an address already in use", async () => {
		await expect(
			authService.signUp({ ...signUp, emailAddress: "taplow.jed@example.com" })
		).rejects.toMatchObject({
			status: 400,
			fieldErrors: { emailAddress: ["This email address is unavailable."] },
		});
	});

	it("confirms a sign up by its code", async () => {
		const response = await authService.confirmSignUp({ token: "abc" });
		expect(response.wants_specimen_access).toBe(true);
		await expect(
			authService.confirmSignUp({ token: "expired" })
		).rejects.toMatchObject({ status: 404 });
	});
});
