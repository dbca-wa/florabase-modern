import { z } from "zod";

export const addEmailSchema = z
	.object({
		password: z.string().min(1, "Current password is required."),
		email: z.string().email("Please enter a valid email address."),
		emailConfirmation: z.string().email("Please confirm your email address."),
	})
	.refine((data) => data.email === data.emailConfirmation, {
		message: "Email addresses do not match.",
		path: ["emailConfirmation"],
	});

export const changePasswordSchema = z
	.object({
		oldPassword: z.string().min(1, "Current password is required."),
		newPassword: z
			.string()
			.min(8, "New password must be at least 8 characters long."),
		newPasswordConfirmation: z.string().min(1, "Please confirm your password."),
	})
	.refine((data) => data.newPassword === data.newPasswordConfirmation, {
		message: "New passwords do not match.",
		path: ["newPasswordConfirmation"],
	})
	.refine((data) => data.oldPassword !== data.newPassword, {
		message: "New password must be different from your current password.",
		path: ["newPassword"],
	});

export type AddEmailValues = z.infer<typeof addEmailSchema>;
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
