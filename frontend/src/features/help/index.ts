// Public surface of the help feature: feedback service, mutation hooks, and
// the feedback form schemas.

export { helpService } from "./services/help.service";

export { useSubmitFixName, useSubmitContact } from "./hooks/useHelp";

export {
	fixNameSchema,
	fixNameDefaults,
	contactSchema,
	contactDefaults,
	type FixNameInput,
	type FixNameOutput,
	type ContactInput,
	type ContactOutput,
} from "./schemas/feedback.schema";

export type {
	FixNamePayload,
	ContactPayload,
	FeedbackResponse,
} from "./types";
