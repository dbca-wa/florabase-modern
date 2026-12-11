import { z } from "zod";
import {
	MESSAGES,
	confirmMatches,
	email,
	newPassword,
	oneOf,
	passwordText,
	text,
} from "@/shared/utils/validation.utils";

/** The sign in form: the username and password of an account. */
export const loginSchema = z.object({
	username: text({ required: true, min: 4, max: 64 }),
	password: passwordText(),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const loginDefaults: LoginValues = { username: "", password: "" };

/** The access a new account can ask for. */
export const REQUESTED_ROLES = [
	{ value: "specimen", label: "Specimen" },
	{ value: "user", label: "Standard" },
] as const;

export const GROUP_OPTIONS = [
	{ value: "yes", label: "Yes" },
	{ value: "no", label: "No" },
] as const;

/** The sign up form. Individuals give their names and groups give a group name. */
export const signUpSchema = z
	.object({
		username: text({ required: true, min: 4, max: 64 }),
		password: newPassword(),
		passwordConfirmation: passwordText(),
		requestedRole: oneOf(
			REQUESTED_ROLES.map((r) => r.value),
			true
		),
		isGroup: oneOf(["yes", "no"], true),
		givenName: text({ min: 0, max: 64 }),
		surname: text({ min: 0, max: 128 }),
		companyOrGroupName: text({ min: 0, max: 128 }),
		emailAddress: email({ min: 4, max: 128 }),
		telephone: text({ required: true, min: 1, max: 32 }),
		street1: text({ required: true, min: 1, max: 128 }),
		street2: text({ min: 0, max: 128 }),
		suburb: text({ required: true, min: 1, max: 64 }),
		state: text({ required: true, min: 1, max: 8 }),
		postalCode: text({ required: true, min: 1, max: 8 }),
		country: text({ required: true, min: 1, max: 128 }),
		securityQuestion: text({ required: true, min: 10, max: 1024 }),
		securityAnswer: text({ required: true, min: 10, max: 1024 }),
	})
	.superRefine((values, ctx) => {
		confirmMatches(
			ctx,
			values.password,
			values.passwordConfirmation,
			"passwordConfirmation"
		);
		if (values.isGroup === "yes") {
			if (values.companyOrGroupName.trim() === "") {
				ctx.addIssue({
					code: "custom",
					path: ["companyOrGroupName"],
					message:
						"Your company or group name must be provided for group accounts.",
				});
			}
		} else if (values.isGroup === "no") {
			if (values.givenName.trim() === "") {
				ctx.addIssue({
					code: "custom",
					path: ["givenName"],
					message: "Your given name must be provided for personal accounts.",
				});
			}
			if (values.surname.trim() === "") {
				ctx.addIssue({
					code: "custom",
					path: ["surname"],
					message: "Your surname must be provided for personal accounts.",
				});
			}
		}
	});

export type SignUpValues = z.infer<typeof signUpSchema>;

export const signUpDefaults: SignUpValues = {
	username: "",
	password: "",
	passwordConfirmation: "",
	requestedRole: "user",
	isGroup: "no",
	givenName: "",
	surname: "",
	companyOrGroupName: "",
	emailAddress: "",
	telephone: "",
	street1: "",
	street2: "",
	suburb: "",
	state: "",
	postalCode: "",
	country: "",
	securityQuestion: "",
	securityAnswer: "",
};

export const forgotPasswordSchema = z.object({
	email: z.string().email(MESSAGES.invalidEmail),
});

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
