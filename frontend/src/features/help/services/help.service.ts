import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	FeedbackResponse,
	FixNamePayload,
	ForgottenPayload,
	ForgottenResponse,
	MailPayload,
	ResetPasswordPayload,
} from "../types";

// Data access for the help forms. Each call goes through the shared API client
// so the same code works against the mock API and the real backend. The server
// sends the email; nothing is sent from the browser.
export const helpService = {
	/** Submit a suggested correction to a taxon name. */
	submitFixName: (payload: FixNamePayload): Promise<FeedbackResponse> =>
		apiClient.post<FeedbackResponse>(ENDPOINTS.HELP.FIX_NAME, payload),
	/** Send a feedback message. */
	submitMail: (payload: MailPayload): Promise<FeedbackResponse> =>
		apiClient.post<FeedbackResponse>(ENDPOINTS.HELP.MAIL, payload),
	/** Ask for a password reset email. */
	requestPasswordReset: (
		payload: ForgottenPayload
	): Promise<ForgottenResponse> =>
		apiClient.post<ForgottenResponse>(ENDPOINTS.HELP.FORGOTTEN, payload),
	/** Set a new password using the code from the reset email. */
	resetPassword: (payload: ResetPasswordPayload): Promise<FeedbackResponse> =>
		apiClient.post<FeedbackResponse>(ENDPOINTS.HELP.FORGOTTEN_RESET, payload),
};
