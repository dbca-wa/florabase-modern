import { z } from "zod";

/** The validation messages of the original forms. */
export const MESSAGES = {
	required: "Please provide a value for this field.",
	badCharacters:
		"This value may only contain letters, numbers and basic punctuation.",
	invalidEmail: "This value does not seem to be a valid email address.",
	invalidOption: "Please choose from the available options.",
	notNumber: "Please provide a number.",
	notInteger: "Please provide an integer.",
	passwordMismatch: "The confirmation password must match the password.",
	emailMismatch:
		"The confirmation email address must match your chosen email address.",
	authenticationFailed:
		"Authentication failed. Please check that your credentials are correct before trying again. If you have just signed up to Florabase, check that you have confirmed your email address.",
	between: (min: number, max: number) =>
		`You must provide a value between ${min} and ${max} characters long.`,
	tooShort: (min: number) =>
		`You must provide a value at least ${min} characters long.`,
	tooLong: (max: number) =>
		`You must provide a value no more than ${max} characters long.`,
	numberBetween: (min: number, max: number) =>
		`You must provide a number between ${min} and ${max}.`,
	passwordNeeds: (count: number, type: string) =>
		`Please provide a value with at least ${count} ${type} ${count === 1 ? "character" : "characters"}.`,
};

// Control characters, braces, backslashes and angle brackets are rejected.
// eslint-disable-next-line no-control-regex
const UNSAFE = /[\u0000-\u0008\u000E-\u001F\u007F{}\\<>]/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface TextOptions {
	required?: boolean;
	min?: number;
	max?: number;
}

/** Text that is clean of unsafe characters and within its length limits. */
export const text = ({ required = false, min, max }: TextOptions = {}) =>
	z.string().superRefine((value, ctx) => {
		if (value.trim() === "") {
			if (required)
				ctx.addIssue({ code: "custom", message: MESSAGES.required });
			return;
		}
		if (UNSAFE.test(value)) {
			ctx.addIssue({ code: "custom", message: MESSAGES.badCharacters });
		}
		const length = [...value].length;
		if (min !== undefined && max !== undefined) {
			if (length < min || length > max) {
				ctx.addIssue({ code: "custom", message: MESSAGES.between(min, max) });
			}
		} else if (min !== undefined && length < min) {
			ctx.addIssue({ code: "custom", message: MESSAGES.tooShort(min) });
		} else if (max !== undefined && length > max) {
			ctx.addIssue({ code: "custom", message: MESSAGES.tooLong(max) });
		}
	});

/** A required email address, within the optional length limits. */
export const email = (options: Omit<TextOptions, "required"> = {}) =>
	text({ ...options, required: true }).superRefine((value, ctx) => {
		if (value.trim() !== "" && !EMAIL.test(value)) {
			ctx.addIssue({ code: "custom", message: MESSAGES.invalidEmail });
		}
	});

/** One of a fixed set of values; blank is allowed unless the field is required. */
export const oneOf = (values: readonly string[], required = false) =>
	z.string().superRefine((value, ctx) => {
		if (value === "") {
			if (required)
				ctx.addIssue({ code: "custom", message: MESSAGES.required });
		} else if (!values.includes(value)) {
			ctx.addIssue({ code: "custom", message: MESSAGES.invalidOption });
		}
	});

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 255;

const count = (value: string, pattern: RegExp) =>
	(value.match(pattern) ?? []).length;

/** A password within the length limits, as typed for confirmation or sign in. */
export const passwordText = () =>
	text({ required: true, min: PASSWORD_MIN, max: PASSWORD_MAX });

/** A new password: within the length limits with a character of each required kind. */
export const newPassword = () =>
	passwordText().superRefine((value, ctx) => {
		if (value === "") return;
		const needs: [RegExp, string][] = [
			[/\p{Ll}/gu, "lowercase"],
			[/\p{Lu}/gu, "uppercase"],
			[/\p{P}/gu, "punctuation"],
			[/\p{Nd}/gu, "numeric"],
		];
		for (const [pattern, type] of needs) {
			if (count(value, pattern) < 1) {
				ctx.addIssue({
					code: "custom",
					message: MESSAGES.passwordNeeds(1, type),
				});
			}
		}
	});

/** Marks the confirmation field when it differs from the value it confirms. */
export const confirmMatches = (
	ctx: z.RefinementCtx,
	value: string,
	confirmation: string,
	path: string
) => {
	if (confirmation !== "" && confirmation !== value) {
		ctx.addIssue({
			code: "custom",
			path: [path],
			message: MESSAGES.passwordMismatch,
		});
	}
};
