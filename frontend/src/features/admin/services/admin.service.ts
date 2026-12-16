import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	AccountUser,
	AdminUserListParams,
	ListParams,
	Paginated,
} from "@/shared/types";
import type { PendingTask, RenewalAction } from "../types";

const toQuery = (params?: ListParams) => ({ params });

export const adminService = {
	listUsers: (params?: AdminUserListParams): Promise<Paginated<AccountUser>> =>
		apiClient.get<Paginated<AccountUser>>(
			ENDPOINTS.ADMIN.USERS,
			toQuery(params)
		),
	/** The first letters of the names users are filed under. */
	listLetters: (): Promise<string[]> =>
		apiClient.get<string[]>(ENDPOINTS.ADMIN.USER_LETTERS),
	searchUsers: (
		q: string,
		params?: ListParams
	): Promise<Paginated<AccountUser>> =>
		apiClient.get<Paginated<AccountUser>>(ENDPOINTS.ADMIN.USER_SEARCH, {
			params: { ...params, q },
		}),
	getUser: (id: number | string): Promise<AccountUser> =>
		apiClient.get<AccountUser>(ENDPOINTS.ADMIN.USER_DETAIL(id)),
	toggleDisabled: (id: number | string): Promise<AccountUser> =>
		apiClient.post<AccountUser>(ENDPOINTS.ADMIN.USER_TOGGLE_DISABLED(id)),
	deleteUser: (id: number | string): Promise<void> =>
		apiClient.delete<void>(ENDPOINTS.ADMIN.USER_DETAIL(id)),
	listPendingRegistrations: (
		params?: ListParams
	): Promise<Paginated<AccountUser>> =>
		apiClient.get<Paginated<AccountUser>>(
			ENDPOINTS.ADMIN.PENDING_REGISTRATIONS,
			toQuery(params)
		),
	/** Accepts or refuses a pending request for specimen access. */
	processPending: (
		id: number | string,
		task: PendingTask
	): Promise<AccountUser> =>
		apiClient.post<AccountUser>(ENDPOINTS.ADMIN.PENDING_APPROVE(id), { task }),
	listRenewals: (params?: ListParams): Promise<Paginated<AccountUser>> =>
		apiClient.get<Paginated<AccountUser>>(
			ENDPOINTS.ADMIN.RENEWALS,
			toQuery(params)
		),
	/** Sends a renewal notice, renews or cancels a paid account. */
	renewalAction: (
		id: number | string,
		action: RenewalAction
	): Promise<AccountUser> =>
		apiClient.post<AccountUser>(ENDPOINTS.ADMIN.RENEWAL_ACTION(id, action)),
};
