import { describe, expect, it } from "vitest";
import {
	fixNameDefaults,
	fixNameSchema,
	forgottenSchema,
	isMailTopic,
	mailSchema,
	resetPasswordSchema,
} from "./help.schemas";

const messagesFor = (
	result: {
		success: boolean;
		error?: { issues: { path: PropertyKey[]; message: string }[] };
	},
	field: string
) =>
	(result.error?.issues ?? [])
		.filter((issue) => issue.path[0] === field)
		.map((issue) => issue.message);

const validFixName = {
	...fixNameDefaults,
	realName: "Jane Botanist",
	email: "jane@example.com",
	reason: "Other",
};

describe("fixNameSchema", () => {
	it("accepts the required fields alone", () => {
		expect(fixNameSchema.safeParse(validFixName).success).toBe(true);
	});

	it("requires a name, email address and reason", () => {
		const result = fixNameSchema.safeParse(fixNameDefaults);
		for (const field of ["realName", "email", "reason"]) {
			expect(messagesFor(result, field)).toEqual([
				"Please provide a value for this field.",
			]);
		}
	});

	it("limits the name to 8 to 128 characters", () => {
		const result = fixNameSchema.safeParse({
			...validFixName,
			realName: "Jane",
		});
		expect(messagesFor(result, "realName")).toEqual([
			"You must provide a value between 8 and 128 characters long.",
		]);
	});

	it("rejects an invalid email address", () => {
		const result = fixNameSchema.safeParse({ ...validFixName, email: "jane" });
		expect(messagesFor(result, "email")).toEqual([
			"This value does not seem to be a valid email address.",
		]);
	});

	it("rejects unsafe characters", () => {
		const result = fixNameSchema.safeParse({
			...validFixName,
			newSpecies: "<script>",
		});
		expect(messagesFor(result, "newSpecies")).toEqual([
			"This value may only contain letters, numbers and basic punctuation.",
		]);
	});

	it("keeps the new name id within its range", () => {
		const low = fixNameSchema.safeParse({ ...validFixName, newNameId: "0" });
		expect(messagesFor(low, "newNameId")).toEqual([
			"You must provide a number between 1 and 100000.",
		]);
		const text = fixNameSchema.safeParse({ ...validFixName, newNameId: "x" });
		expect(messagesFor(text, "newNameId")).toEqual([
			"Please provide a number.",
		]);
		expect(
			fixNameSchema.safeParse({ ...validFixName, newNameId: "100000" }).success
		).toBe(true);
	});

	it("only accepts the listed options", () => {
		const result = fixNameSchema.safeParse({
			...validFixName,
			action: "delete",
			newInfraspecificRank: "tribe",
		});
		expect(messagesFor(result, "action")).toEqual([
			"Please choose from the available options.",
		]);
		expect(messagesFor(result, "newInfraspecificRank")).toEqual([
			"Please choose from the available options.",
		]);
	});
});

describe("mailSchema", () => {
	it("requires a name, email address and message", () => {
		const result = mailSchema.safeParse({
			realName: "",
			email: "",
			message: "",
		});
		expect(result.success).toBe(false);
		expect(result.error?.issues).toHaveLength(3);
	});

	it("recognises the feedback topics", () => {
		expect(isMailTopic("feedback")).toBe(true);
		expect(isMailTopic("interactive-keys")).toBe(true);
		expect(isMailTopic("other")).toBe(false);
		expect(isMailTopic(null)).toBe(false);
	});
});

describe("forgottenSchema", () => {
	const valid = {
		username: "jbotanist",
		emailAddress: "jane@example.com",
		street1: "1 Example Street",
		securityQuestion: "What was my first pet called?",
		securityAnswer: "A made up answer",
	};

	it("accepts complete answers", () => {
		expect(forgottenSchema.safeParse(valid).success).toBe(true);
	});

	it("needs a question and answer of at least 10 characters", () => {
		const result = forgottenSchema.safeParse({
			...valid,
			securityQuestion: "Short",
			securityAnswer: "Short",
		});
		const message =
			"You must provide a value between 10 and 1024 characters long.";
		expect(messagesFor(result, "securityQuestion")).toEqual([message]);
		expect(messagesFor(result, "securityAnswer")).toEqual([message]);
	});
});

describe("resetPasswordSchema", () => {
	it("accepts a password with each kind of character", () => {
		const values = {
			password: "Correct-horse-1",
			passwordConfirmation: "Correct-horse-1",
		};
		expect(resetPasswordSchema.safeParse(values).success).toBe(true);
	});

	it("names each kind of character that is missing", () => {
		const result = resetPasswordSchema.safeParse({
			password: "abcdefgh",
			passwordConfirmation: "abcdefgh",
		});
		expect(messagesFor(result, "password")).toEqual([
			"Please provide a value with at least 1 uppercase character.",
			"Please provide a value with at least 1 punctuation character.",
			"Please provide a value with at least 1 numeric character.",
		]);
	});

	it("requires the confirmation to match", () => {
		const result = resetPasswordSchema.safeParse({
			password: "Correct-horse-1",
			passwordConfirmation: "Correct-horse-2",
		});
		expect(messagesFor(result, "passwordConfirmation")).toEqual([
			"The confirmation password must match the password.",
		]);
	});
});
