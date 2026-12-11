import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	AccountUser,
	CurrentUserResponse,
	LoginRequest,
	SignUpRequest,
	ForgotPasswordRequest,
	SignUpConfirmRequest,
	SignUpConfirmResponse,
} from "@/shared/types";

// Authentication is session/cookie based; the client sends credentials on every
// request, so these calls only carry the payloads. Pre-auth calls use the public
// (auth-skipping) client variants.
export const authService = {
	getCurrentUser: (): Promise<CurrentUserResponse> =>
		// A 401 here just means "anonymous", so opt out of the global redirect.
		apiClient.get<CurrentUserResponse>(ENDPOINTS.AUTH.ME, {
			headers: { "X-Skip-Auth-Redirect": "true" },
		}),

	login: (payload: LoginRequest): Promise<AccountUser> =>
		apiClient.postPublic<AccountUser>(ENDPOINTS.AUTH.LOGIN, payload),

	logout: (): Promise<void> => apiClient.post<void>(ENDPOINTS.AUTH.LOGOUT),

	signUp: (payload: SignUpRequest): Promise<{ detail: string }> =>
		apiClient.postPublic<{ detail: string }>(ENDPOINTS.AUTH.SIGN_UP, payload),

	confirmSignUp: (
		payload: SignUpConfirmRequest
	): Promise<SignUpConfirmResponse> =>
		apiClient.postPublic<SignUpConfirmResponse>(
			ENDPOINTS.AUTH.SIGN_UP_CONFIRM,
			payload
		),
	forgotPassword: (
		payload: ForgotPasswordRequest
	): Promise<{ detail: string }> =>
		apiClient.postPublic<{ detail: string }>(
			ENDPOINTS.AUTH.FORGOT_PASSWORD,
			payload
		),
};
