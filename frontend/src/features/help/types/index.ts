// Feature-local payload and response shapes for the help feedback flows.

/** Payload for suggesting a correction to a taxon name. */
export interface FixNamePayload {
	realName: string;
	email: string;
	action: string;
	reason: string;
	nameId?: string;
	naturalised?: string;
	familyOrGenus?: string;
	species?: string;
	infraspecificRank?: string;
	infraspecies?: string;
	author?: string;
	additionalInformation?: string;
}

/** Payload for a general contact/feedback message. */
export interface ContactPayload {
	realName: string;
	email: string;
	message: string;
}

/** Both feedback endpoints acknowledge with a human-readable detail string. */
export interface FeedbackResponse {
	detail: string;
}
