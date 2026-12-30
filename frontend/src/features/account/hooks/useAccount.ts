import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { rootStore } from "@/app/stores/root.store";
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
			rootStore.messageStore.showNext({
				level: "info",
				text: "Your email address was successfully added, please check your email account for a confirmation message.",
			});
		},
	});
};

/** Changes the password. Field errors are left for the form to show. */
export const useChangePassword = () =>
	useMutation({
		mutationFn: (payload: ChangePasswordPayload) =>
			accountService.changePassword(payload),
		onSuccess: () => {
			rootStore.messageStore.showNext({
				level: "info",
				title: "Password successfully changed",
				text: "Thanks! Your account password was successfully changed. As an additional precaution, you now need to sign in again to continue using your account.",
			});
		},
	});

/** Deletes the signed-in account. */
export const useDeleteAccount = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: accountService.remove,
		onSuccess: () => {
			queryClient.removeQueries({ queryKey: accountKeys.all });
			rootStore.messageStore.showNext({
				level: "info",
				title: "Account successfully deleted",
				text: "Your account was successfully deleted. All the data we have on you is now deleted, and in time will also be gone from all our systems. We are sorry to see you go! If you ever decide to come back, just sign up to get going again.",
			});
		},
		onError: (error: ApiError) => {
			rootStore.messageStore.show({
				level: "info",
				text:
					error.message ||
					"We were unable to delete your account. This is an unexpected problem, please contact us directly through our feedback form. Sorry about this!",
			});
		},
	});
};
