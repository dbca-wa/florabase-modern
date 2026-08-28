import { useQuery } from "@tanstack/react-query";
import type { ListParams } from "@/shared/types";
import { adminService } from "../services/admin.service";

export const adminKeys = {
	all: ["admin"] as const,
	users: (params?: ListParams) => [...adminKeys.all, "users", params] as const,
	user: (id: number | string) => [...adminKeys.all, "user", id] as const,
	pending: () => [...adminKeys.all, "pending"] as const,
	renewals: () => [...adminKeys.all, "renewals"] as const,
};

const STALE_TIME = 60 * 1000;

export const useAdminUsers = (params?: ListParams) =>
	useQuery({
		queryKey: adminKeys.users(params),
		queryFn: () => adminService.listUsers(params),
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
