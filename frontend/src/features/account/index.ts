export { accountService } from "./services/account.service";
export {
	useAccount,
	useAddEmail,
	useChangePassword,
	useDeleteAccount,
	accountKeys,
} from "./hooks/useAccount";
export {
	addEmailSchema,
	addEmailDefaults,
	changePasswordSchema,
	changePasswordDefaults,
	type AddEmailValues,
	type ChangePasswordValues,
} from "./schemas";
export type { AddEmailPayload, ChangePasswordPayload } from "./types";
