import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { rootStore } from "@/app/stores/root.store";
import type { ApiError } from "@/shared/services/api";
import type { AdminUserListParams } from "@/shared/types";
import { adminService } from "../services/admin.service";
import type { PendingTask, RenewalAction } from "../types";

export const adminKeys = {
	all: ["admin"] as const,
	users: (params?: AdminUserListParams) =>
		[...adminKeys.all, "users", params] as const,
	letters: () => [...adminKeys.all, "letters"] as const,
	search: (q: string) => [...adminKeys.all, "search", q] as const,
	user: (id: number | string) => [...adminKeys.all, "user", id] as const,
	pending: () => [...adminKeys.all, "pending"] as const,
	renewals: () => [...adminKeys.all, "renewals"] as const,
};

const STALE_TIME = 60 * 1000;
/** The original lists every user under a letter on one page. */
const ALL = 1000;

export const useAdminUsers = (params?: AdminUserListParams) =>
	useQuery({
		queryKey: adminKeys.users(params),
		queryFn: () => adminService.listUsers({ page_size: ALL, ...params }),
		staleTime: STALE_TIME,
		enabled: params?.letter !== "",
	});

export const useAdminUserLetters = () =>
	useQuery({
		queryKey: adminKeys.letters(),
		queryFn: adminService.listLetters,
		staleTime: STALE_TIME,
	});

export const useAdminUserSearch = (q: string) =>
	useQuery({
		queryKey: adminKeys.search(q),
		queryFn: () => adminService.searchUsers(q, { page_size: ALL }),
		enabled: q.trim() !== "",
		staleTime: STALE_TIME,
	});

export const useAdminUser = (id: number | string | undefined) =>
	useQuery({
		queryKey: adminKeys.user(id ?? ""),
		queryFn: () => adminService.getUser(id as number | string),
		enabled: !!id,
		staleTime: STALE_TIME,
	});

export const usePendingRegistrations = () =>
	useQuery({
		queryKey: adminKeys.pending(),
		queryFn: () => adminService.listPendingRegistrations(),
		staleTime: STALE_TIME,
	});

export const useRenewals = () =>
	useQuery({
		queryKey: adminKeys.renewals(),
		queryFn: () => adminService.listRenewals(),
		staleTime: STALE_TIME,
	});

const useAdminMutation = <TArgs, TResult>(
	mutationFn: (args: TArgs) => Promise<TResult>,
	success: string,
	carryToNextPage = false
) => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn,
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: adminKeys.all });
			const message = { level: "info", text: success } as const;
			if (carryToNextPage) rootStore.messageStore.showNext(message);
			else rootStore.messageStore.show(message);
		},
		onError: (error: ApiError) => {
			rootStore.messageStore.show({
				level: "danger",
				text: error.message || "Unable to save user account data.",
			});
		},
	});
};

export const useToggleUserDisabled = () =>
	useAdminMutation(
		(id: number | string) => adminService.toggleDisabled(id),
		"The account has been updated."
	);

/** Deletes an account; set `carryToNextPage` when the page moves on afterwards. */
export const useDeleteUser = (carryToNextPage = false) =>
	useAdminMutation(
		(id: number | string) => adminService.deleteUser(id),
		"The account has been deleted.",
		carryToNextPage
	);

export const useProcessPending = () =>
	useAdminMutation(
		({ id, task }: { id: number; task: PendingTask }) =>
			adminService.processPending(id, task),
		"The account has now been updated."
	);

export const useRenewalAction = () =>
	useAdminMutation(
		({ id, action }: { id: number; action: RenewalAction }) =>
			adminService.renewalAction(id, action),
		"The account has now been updated."
	);
