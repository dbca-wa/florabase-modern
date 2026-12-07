import { useMutation } from "@tanstack/react-query";
import { helpService } from "../services/help.service";

// The forms show their own field errors and the pages decide where to go next,
// so these hooks only wrap the requests.

/** Submit a suggested name correction. */
export const useSubmitFixName = () =>
	useMutation({ mutationFn: helpService.submitFixName });

/** Send a feedback message. */
export const useSubmitMail = () =>
	useMutation({ mutationFn: helpService.submitMail });

/** Ask for a password reset email. */
export const useRequestPasswordReset = () =>
	useMutation({ mutationFn: helpService.requestPasswordReset });

/** Set a new password from the reset email. */
export const useResetPassword = () =>
	useMutation({ mutationFn: helpService.resetPassword });
