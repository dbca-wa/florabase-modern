import { z } from "zod";
import { email, MESSAGES, oneOf, text } from "./validation";

export const FIX_NAME_ACTIONS = [
	{ value: "new", label: "New name" },
	{ value: "change", label: "Change to existing name" },
] as const;

export const FIX_NAME_REASONS = [
	"Spelling correction",
	"Exclusion",
	"Nomenclatural synonym",
	"Taxonomic synonym",
	"Misapplied name",
	"Formally published",
	"Name is in error",
	"Descriptive data correction",
	"Image correction",
	"Map correction",
	"Interactive key correction",
	"Specimen correction",
	"Other",
] as const;

export const INFRASPECIFIC_RANKS = [
	{ value: "cv", label: "Cultivar" },
	{ value: "subforma", label: "Subforma" },
	{ value: "subsp", label: "Subspecies" },
	{ value: "subvar", label: "Subvar" },
	{ value: "var", label: "Variety" },
] as const;

const NAME_ID_MIN = 1;
const NAME_ID_MAX = 100000;

const nameId = z.string().superRefine((value, ctx) => {
	if (value.trim() === "") return;
	const number = Number(value);
	if (Number.isNaN(number)) {
		ctx.addIssue({ code: "custom", message: MESSAGES.notNumber });
	} else if (number < NAME_ID_MIN || number > NAME_ID_MAX) {
		ctx.addIssue({
			code: "custom",
			message: MESSAGES.numberBetween(NAME_ID_MIN, NAME_ID_MAX),
		});
	}
});

/** The name correction form. */
export const fixNameSchema = z.object({
	realName: text({ required: true, min: 8, max: 128 }),
	email: email(),
	action: oneOf(
		FIX_NAME_ACTIONS.map((a) => a.value),
		true
	),
	reason: oneOf(FIX_NAME_REASONS, true),
	newNameId: nameId,
	newNaturalised: oneOf(["yes", "no"]),
	newFamilyOrGenus: text(),
	newSpecies: text(),
	newInfraspecificRank: oneOf(INFRASPECIFIC_RANKS.map((r) => r.value)),
	newInfraspecies: text(),
	newAuthor: text(),
	additionalInformation: text(),
});

export type FixNameValues = z.infer<typeof fixNameSchema>;

export const fixNameDefaults: FixNameValues = {
	realName: "",
	email: "",
	action: "change",
	reason: "",
	newNameId: "",
	newNaturalised: "",
	newFamilyOrGenus: "",
	newSpecies: "",
	newInfraspecificRank: "",
	newInfraspecies: "",
	newAuthor: "",
	additionalInformation: "",
};

/** The feedback form shared by the site's contact links. */
export const mailSchema = z.object({
	realName: text({ required: true }),
	email: email(),
	message: text({ required: true }),
});

export type MailValues = z.infer<typeof mailSchema>;

export const mailDefaults: MailValues = {
	realName: "",
	email: "",
	message: "",
};

/** Step one of the forgotten password request. */
export const forgottenSchema = z.object({
	username: text({ required: true }),
	emailAddress: email({ min: 4, max: 128 }),
	street1: text({ required: true, min: 1, max: 128 }),
	securityQuestion: text({ required: true, min: 10, max: 1024 }),
	securityAnswer: text({ required: true, min: 10, max: 1024 }),
});

export type ForgottenValues = z.infer<typeof forgottenSchema>;

export const forgottenDefaults: ForgottenValues = {
	username: "",
	emailAddress: "",
	street1: "",
	securityQuestion: "",
	securityAnswer: "",
};

const PASSWORD_MIN = 8;
const PASSWORD_MAX = 255;

const count = (value: string, pattern: RegExp) =>
	(value.match(pattern) ?? []).length;

const password = text({ required: true, min: PASSWORD_MIN, max: PASSWORD_MAX });

/** Step three: choosing the new password. */
export const resetPasswordSchema = z
	.object({
		password: password.superRefine((value, ctx) => {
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
		}),
		passwordConfirmation: password,
	})
	.superRefine((values, ctx) => {
		if (
			values.passwordConfirmation !== "" &&
			values.passwordConfirmation !== values.password
		) {
			ctx.addIssue({
				code: "custom",
				path: ["passwordConfirmation"],
				message: MESSAGES.passwordMismatch,
			});
		}
	});

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

export const resetPasswordDefaults: ResetPasswordValues = {
	password: "",
	passwordConfirmation: "",
};

/** The feedback topics the mail form accepts, with the wording shown above the form. */
export const MAIL_TOPICS = {
	catalogue: {
		title: "Want to comment about our Descriptive Catalogue?",
		blurb:
			"To email us with any comments about our Descriptive Catalogue, please fill in your details below, then click Submit.",
	},
	copyright: {
		title: "Want to comment about our copyright?",
		blurb:
			"To email us with any comments you have regarding our copyright, please fill in your details below, then click Submit.",
	},
	error: {
		title: "Found an error in Florabase?",
		blurb:
			"To notify us of an error you’ve found in Florabase, please fill in your details below, then click Submit.",
	},
	feedback: {
		title: "Send us your feedback",
		blurb:
			"To email us with any feedback you have about Florabase, please fill in your details below, then click Submit.",
	},
	"interactive-keys": {
		title: "Send us feedback on our hosted interactive keys.",
		blurb:
			"To email us with feedback you have about any of our hosted interactive keys, please fill in your details below, then click Submit.",
	},
} as const;

export type MailTopic = keyof typeof MAIL_TOPICS;

export const isMailTopic = (value: string | null): value is MailTopic =>
	value !== null && value in MAIL_TOPICS;
