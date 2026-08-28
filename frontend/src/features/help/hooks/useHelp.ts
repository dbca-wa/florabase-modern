import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "@/shared/services/api";
import { helpService } from "../services/help.service";

// Pull a readable message out of a rejected request, falling back to a sensible
// default when the error shape is unexpected.
const errorMessage = (error: unknown, fallback: string): string => {
	if (error && typeof error === "object" && "message" in error) {
		const message = (error as ApiError).message;
		if (typeof message === "string" && message.length > 0) return message;
	}
	return fallback;
};

/** Submit a suggested name correction, toasting the outcome. */
export const useSubmitFixName = () =>
	useMutation({
		mutationFn: helpService.submitFixName,
		onSuccess: (response) => {
			toast.success(
				response.detail ||
					"Thanks, your suggested correction has been sent."
			);
		},
		onError: (error) => {
			toast.error(
				errorMessage(
					error,
					"We could not send your correction. Please try again later."
				)
			);
		},
	});

/** Send a general contact message, toasting the outcome. */
export const useSubmitContact = () =>
	useMutation({
		mutationFn: helpService.submitContact,
		onSuccess: (response) => {
			toast.success(
				response.detail || "Thanks, your message has been sent."
			);
		},
		onError: (error) => {
			toast.error(
				errorMessage(
					error,
					"We could not send your message. Please try again later."
				)
			);
		},
	});
