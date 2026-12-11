import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "@/shared/services/api";
import type { SignUpRequest, ForgotPasswordRequest } from "@/shared/types";
import { authService } from "../services/auth.service";

/** Submits a sign up. The form shows any field errors, so no message is raised here. */
export const useSignUp = () =>
	useMutation({
		mutationFn: (payload: SignUpRequest) => authService.signUp(payload),
	});

/** Confirms the email address a new account was signed up with. */
export const useConfirmSignUp = () =>
	useMutation({
		mutationFn: (token: string) => authService.confirmSignUp({ token }),
	});

export const useForgotPassword = () =>
	useMutation({
		mutationFn: (payload: ForgotPasswordRequest) =>
			authService.forgotPassword(payload),
		onSuccess: (response) => {
			toast.success(response.detail || "Reset instructions sent.");
		},
		onError: (error: ApiError) => {
			toast.error(error.message || "Could not send reset instructions.");
		},
	});
