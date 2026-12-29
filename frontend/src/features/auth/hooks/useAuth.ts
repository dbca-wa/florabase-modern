import { useMutation } from "@tanstack/react-query";
import type { SignUpRequest } from "@/shared/types";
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
