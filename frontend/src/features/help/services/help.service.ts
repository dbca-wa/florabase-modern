import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type {
	ContactPayload,
	FeedbackResponse,
	FixNamePayload,
} from "../types";

// Data access for the help feedback flows. Both calls go through the shared API
// client so the same code works against the mock API and the real backend.
export const helpService = {
	/** Submit a suggested correction to a taxon name. */
	submitFixName: (payload: FixNamePayload): Promise<FeedbackResponse> =>
		apiClient.post<FeedbackResponse>(ENDPOINTS.HELP.FIX_NAME, payload),

	/** Send a general contact or feedback message. */
	submitContact: (payload: ContactPayload): Promise<FeedbackResponse> =>
		apiClient.post<FeedbackResponse>(ENDPOINTS.HELP.CONTACT, payload),
};
