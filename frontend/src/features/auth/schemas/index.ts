import { z } from "zod";

export const loginSchema = z.object({
	username: z.string().min(1, "Username is required."),
	password: z.string().min(1, "Password is required."),
});

export const signUpSchema = z
	.object({
		username: z.string().min(1, "Username is required."),
		email: z.string().email("Please enter a valid email address."),
		password: z.string().min(8, "Password must be at least 8 characters."),
		passwordConfirmation: z.string().min(1, "Please confirm your password."),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
	})
	.refine((data) => data.password === data.passwordConfirmation, {
		message: "Passwords do not match.",
		path: ["passwordConfirmation"],
	});

export const forgotPasswordSchema = z.object({
	email: z.string().email("Please enter a valid email address."),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type SignUpValues = z.infer<typeof signUpSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
