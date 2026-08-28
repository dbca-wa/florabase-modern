import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "@/shared/services/api";
import { accountService } from "../services/account.service";
import type { AddEmailPayload, ChangePasswordPayload } from "../types";

export const accountKeys = {
	all: ["account"] as const,
	detail: () => [...accountKeys.all, "detail"] as const,
};

export const useAccount = () =>
	useQuery({
		queryKey: accountKeys.detail(),
		queryFn: accountService.get,
		staleTime: 5 * 60 * 1000,
	});

export const useAddEmail = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: AddEmailPayload) => accountService.addEmail(payload),
		onSuccess: async (response) => {
			await queryClient.invalidateQueries({ queryKey: accountKeys.all });
			toast.success(response.detail || "Email address added.");
		},
		onError: (error: ApiError) => {
			toast.error(error.message || "Could not add the email address.");
		},
	});
};

export const useChangePassword = () =>
	useMutation({
		mutationFn: (payload: ChangePasswordPayload) =>
			accountService.changePassword(payload),
		onSuccess: (response) => {
			toast.success(response.detail || "Password updated.");
		},
		onError: (error: ApiError) => {
			toast.error(error.message || "Could not update the password.");
		},
	});
