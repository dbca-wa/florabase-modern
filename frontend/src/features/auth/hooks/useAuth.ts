import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "@/shared/services/api";
import type { SignUpRequest, ForgotPasswordRequest } from "@/shared/types";
import { authService } from "../services/auth.service";

export const useSignUp = () =>
	useMutation({
		mutationFn: (payload: SignUpRequest) => authService.signUp(payload),
		onSuccess: (response) => {
			toast.success(response.detail || "Confirmation email sent.");
		},
		onError: (error: ApiError) => {
			toast.error(error.message || "Could not create the account.");
		},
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
