import { z } from "zod";

// Validation for the help feedback forms. Required fields carry user-facing
// messages; optional fields are trimmed and default to empty strings so the
// form shape stays stable.

const requiredText = (message: string) => z.string().trim().min(1, message);

const optionalText = z
	.string()
	.trim()
	.optional()
	.transform((value) => value ?? "");

export const fixNameSchema = z.object({
	realName: requiredText("Please enter your name"),
	email: z
		.string()
		.trim()
		.min(1, "Please enter your email address")
		.email("Please enter a valid email address"),
	action: requiredText("Please select the action required"),
	reason: requiredText("Please tell us the reason for the correction"),
	nameId: optionalText,
	naturalised: optionalText,
	familyOrGenus: optionalText,
	species: optionalText,
	infraspecificRank: optionalText,
	infraspecies: optionalText,
	author: optionalText,
	additionalInformation: optionalText,
});

export type FixNameInput = z.input<typeof fixNameSchema>;
export type FixNameOutput = z.output<typeof fixNameSchema>;

export const fixNameDefaults: FixNameInput = {
	realName: "",
	email: "",
	action: "",
	reason: "",
	nameId: "",
	naturalised: "",
	familyOrGenus: "",
	species: "",
	infraspecificRank: "",
	infraspecies: "",
	author: "",
	additionalInformation: "",
};

export const contactSchema = z.object({
	realName: requiredText("Please enter your name"),
	email: z
		.string()
		.trim()
		.min(1, "Please enter your email address")
		.email("Please enter a valid email address"),
	message: requiredText("Please enter your message"),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactOutput = z.output<typeof contactSchema>;

export const contactDefaults: ContactInput = {
	realName: "",
	email: "",
	message: "",
};
