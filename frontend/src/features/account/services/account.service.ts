import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { AccountUser } from "@/shared/types";
import type { AddEmailPayload, ChangePasswordPayload } from "../types";

export const accountService = {
	get: (): Promise<AccountUser> =>
		apiClient.get<AccountUser>(ENDPOINTS.ACCOUNT.DETAIL),
	addEmail: (payload: AddEmailPayload): Promise<{ detail: string }> =>
		apiClient.post<{ detail: string }>(ENDPOINTS.ACCOUNT.EMAIL, payload),
	changePassword: (
		payload: ChangePasswordPayload
	): Promise<{ detail: string }> =>
		apiClient.post<{ detail: string }>(ENDPOINTS.ACCOUNT.PASSWORD, payload),
	remove: (): Promise<void> => apiClient.delete<void>(ENDPOINTS.ACCOUNT.DETAIL),
};
