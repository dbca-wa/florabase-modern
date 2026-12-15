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

/** Adds an email address. Field errors are left for the form to show. */
export const useAddEmail = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: AddEmailPayload) => accountService.addEmail(payload),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: accountKeys.all });
			toast.success(
				"Your email address was successfully added, please check your email account for a confirmation message."
			);
		},
	});
};

/** Changes the password. Field errors are left for the form to show. */
export const useChangePassword = () =>
	useMutation({
		mutationFn: (payload: ChangePasswordPayload) =>
			accountService.changePassword(payload),
		onSuccess: () => {
			toast.success("Password successfully changed");
		},
	});

/** Deletes the signed-in account. */
export const useDeleteAccount = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: accountService.remove,
		onSuccess: () => {
			queryClient.removeQueries({ queryKey: accountKeys.all });
			toast.success("Account successfully deleted");
		},
		onError: (error: ApiError) => {
			toast.error(error.message || "Your account could not be deleted.");
		},
	});
};
