import { describe, expect, it } from "vitest";
import { loginSchema, signUpDefaults, signUpSchema } from ".";

const messages = (result: {
	success: boolean;
	error?: { issues: { path: PropertyKey[]; message: string }[] };
}) =>
	Object.fromEntries(
		(result.error?.issues ?? []).map((issue) => [
			String(issue.path[0]),
			issue.message,
		])
	);

const valid = {
	...signUpDefaults,
	username: "taplow.jed",
	password: "Example-pass1",
	passwordConfirmation: "Example-pass1",
	givenName: "Jed",
	surname: "TAPLOW",
	emailAddress: "jed@example.com",
	telephone: "0400 000 000",
	street1: "1 Example Street",
	suburb: "Perth",
	state: "WA",
	postalCode: "6000",
	country: "Australia",
	securityQuestion: "A made-up question?",
	securityAnswer: "A made-up answer",
};

describe("loginSchema", () => {
	it("needs both fields", () => {
		expect(
			messages(loginSchema.safeParse({ username: "", password: "" }))
		).toEqual({
			username: "Please provide a value for this field.",
			password: "Please provide a value for this field.",
		});
	});

	it("applies the original length limits", () => {
		const result = loginSchema.safeParse({
			username: "abc",
			password: "short",
		});
		expect(messages(result)).toEqual({
			username: "You must provide a value between 4 and 64 characters long.",
			password: "You must provide a value between 8 and 255 characters long.",
		});
	});
});

describe("signUpSchema", () => {
	it("accepts a complete personal account", () => {
		expect(signUpSchema.safeParse(valid).success).toBe(true);
	});

	it("needs names for personal accounts", () => {
		const result = signUpSchema.safeParse({
			...valid,
			givenName: "",
			surname: "",
		});
		expect(messages(result)).toEqual({
			givenName: "Your given name must be provided for personal accounts.",
			surname: "Your surname must be provided for personal accounts.",
		});
	});

	it("needs a group name for group accounts", () => {
		const result = signUpSchema.safeParse({ ...valid, isGroup: "yes" });
		expect(messages(result)).toEqual({
			companyOrGroupName:
				"Your company or group name must be provided for group accounts.",
		});
	});

	it("checks the password strength and confirmation", () => {
		const result = signUpSchema.safeParse({
			...valid,
			password: "alllowercase",
			passwordConfirmation: "different1",
		});
		const found = messages(result);
		expect(found.password).toMatch(/uppercase|punctuation|numeric/);
		expect(found.passwordConfirmation).toBe(
			"The confirmation password must match the password."
		);
	});

	it("only offers the original access choices", () => {
		const result = signUpSchema.safeParse({ ...valid, requestedRole: "admin" });
		expect(messages(result)).toEqual({
			requestedRole: "Please choose from the available options.",
		});
	});
});
