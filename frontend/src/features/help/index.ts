// Public surface of the help feature: feedback service, mutation hooks, and
// the feedback form schemas.

export { HelpLayout } from "./components/HelpLayout";
export { SearchIcon } from "./components/SearchIcon";
export { CollectionNotice } from "./components/CollectionNotice";
export { ForgottenRequestForm } from "./components/ForgottenRequestForm";
export { HelpSidebar } from "./components/HelpSidebar";
export {
	FloatingInput,
	FloatingSelect,
	FloatingTextarea,
	FormLegend,
	RadioRow,
	StackedInput,
	StackedTextarea,
} from "@/shared/components/form/FormFields";
export { applyFieldErrors } from "@/shared/utils/form.utils";
export { HelpMap } from "./components/HelpMap";
export { helpService } from "./services/help.service";
export {
	useSubmitFixName,
	useSubmitMail,
	useRequestPasswordReset,
	useResetPassword,
} from "./hooks/useHelp";
export {
	fixNameSchema,
	fixNameDefaults,
	mailSchema,
	mailDefaults,
	forgottenSchema,
	forgottenDefaults,
	resetPasswordSchema,
	resetPasswordDefaults,
	isMailTopic,
	FIX_NAME_ACTIONS,
	FIX_NAME_REASONS,
	INFRASPECIFIC_RANKS,
	MAIL_TOPICS,
	type FixNameValues,
	type MailValues,
	type MailTopic,
	type ForgottenValues,
	type ResetPasswordValues,
} from "./schemas/help.schemas";
export type {
	FixNamePayload,
	MailPayload,
	ForgottenPayload,
	ForgottenResponse,
	ResetPasswordPayload,
	FeedbackResponse,
} from "./types";
