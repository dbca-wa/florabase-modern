import type {
	FixNameValues,
	ForgottenValues,
	MailTopic,
	MailValues,
	ResetPasswordValues,
} from "../schemas/help.schemas";

/** A correction to a name, sent to the Herbarium by email. */
export interface FixNamePayload extends FixNameValues {
	name_id: number;
}

/** A feedback message on one of the site's topics. */
export interface MailPayload extends MailValues {
	id: MailTopic;
}

/** A request for a password reset email. */
export type ForgottenPayload = ForgottenValues;

/** The new password, with the code from the reset email. */
export interface ResetPasswordPayload extends ResetPasswordValues {
	hash: string;
}

/** The form endpoints acknowledge with a human-readable detail string. */
export interface FeedbackResponse {
	detail: string;
}

/** When a password reset request stops being valid. */
export interface ForgottenResponse extends FeedbackResponse {
	timeout_minutes: number;
	/** ISO 8601 timestamp. */
	expires_at: string;
}
