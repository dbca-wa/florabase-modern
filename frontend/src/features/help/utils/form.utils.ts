import type { FieldPath, FieldValues, UseFormSetError } from "react-hook-form";
import type { ApiError } from "@/shared/services/api";

/**
 * Shows the field errors in a rejected request against the form's fields.
 * Returns true when at least one field was marked, so the caller can tell a
 * validation failure from any other failure.
 */
export const applyFieldErrors = <T extends FieldValues>(
	error: unknown,
	fields: readonly FieldPath<T>[],
	setError: UseFormSetError<T>
): boolean => {
	const fieldErrors = (error as ApiError | undefined)?.fieldErrors;
	if (!fieldErrors) return false;
	let applied = false;
	for (const field of fields) {
		const message = fieldErrors[field]?.[0];
		if (message) {
			setError(field, { type: "server", message });
			applied = true;
		}
	}
	return applied;
};
