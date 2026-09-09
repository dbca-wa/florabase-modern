import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { AccountUser, Paginated, ListParams } from "@/shared/types";

const toQuery = (params?: ListParams) => ({ params });

export const adminService = {
	listUsers: (params?: ListParams): Promise<Paginated<AccountUser>> =>
		apiClient.get<Paginated<AccountUser>>(
			ENDPOINTS.ADMIN.USERS,
			toQuery(params)
		),

	getUser: (id: number | string): Promise<AccountUser> =>
		apiClient.get<AccountUser>(ENDPOINTS.ADMIN.USER_DETAIL(id)),

	listPendingRegistrations: (
		params?: ListParams
	): Promise<Paginated<AccountUser>> =>
		apiClient.get<Paginated<AccountUser>>(
			ENDPOINTS.ADMIN.PENDING_REGISTRATIONS,
			toQuery(params)
		),

	listRenewals: (params?: ListParams): Promise<Paginated<AccountUser>> =>
		apiClient.get<Paginated<AccountUser>>(
			ENDPOINTS.ADMIN.RENEWALS,
			toQuery(params)
		),
};
