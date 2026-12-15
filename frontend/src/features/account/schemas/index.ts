import { z } from "zod";
import {
	MESSAGES,
	confirmMatches,
	email,
	newPassword,
	passwordText,
	text,
} from "@/shared/utils/validation.utils";

/** Adding another email address: the current password, then the address twice. */
export const addEmailSchema = z
	.object({
		password: passwordText(),
		newEmailAddress: email({ min: 4, max: 128 }),
		newEmailAddressConfirmation: email({ min: 4, max: 128 }),
	})
	.superRefine((values, ctx) => {
		if (
			values.newEmailAddressConfirmation !== "" &&
			values.newEmailAddressConfirmation !== values.newEmailAddress
		) {
			ctx.addIssue({
				code: "custom",
				path: ["newEmailAddressConfirmation"],
				message: MESSAGES.emailMismatch,
			});
		}
	});

export type AddEmailValues = z.infer<typeof addEmailSchema>;

export const addEmailDefaults: AddEmailValues = {
	password: "",
	newEmailAddress: "",
	newEmailAddressConfirmation: "",
};

/**
 * Changing the password. The old password has no length limits so that very
 * old passwords can still be changed.
 */
export const changePasswordSchema = z
	.object({
		oldPassword: text({ required: true }),
		newPassword: newPassword(),
		newPasswordConfirmation: passwordText(),
	})
	.superRefine((values, ctx) =>
		confirmMatches(
			ctx,
			values.newPassword,
			values.newPasswordConfirmation,
			"newPasswordConfirmation"
		)
	);

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;

export const changePasswordDefaults: ChangePasswordValues = {
	oldPassword: "",
	newPassword: "",
	newPasswordConfirmation: "",
};
