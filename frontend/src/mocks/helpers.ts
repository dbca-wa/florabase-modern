import { HttpResponse } from "msw";
import type { ZodType } from "zod";
import type { Paginated, Role } from "@/shared/types";
import { currentMockUser } from "./handlers/auth.handlers";

/** Parse pagination params from a request URL, with sane defaults. */
export const readPageParams = (url: URL) => {
	const page = Number(url.searchParams.get("page")) || 1;
	const pageSize = Number(url.searchParams.get("page_size")) || 20;
	return { page, pageSize };
};

/** Apply page/page_size to a list and wrap it in the standard envelope. */
export const paginate = <T>(
	items: T[],
	page: number,
	pageSize: number
): Paginated<T> => {
	const start = (page - 1) * pageSize;
	return {
		count: items.length,
		page,
		page_size: pageSize,
		results: items.slice(start, start + pageSize),
	};
};

/** Case-insensitive substring match against any of the given fields. */
export const matchesSearch = <T>(
	item: T,
	term: string | null,
	fields: (keyof T)[]
): boolean => {
	if (!term) return true;
	const needle = term.toLowerCase();
	return fields.some((field) => {
		const value = item[field];
		return typeof value === "string" && value.toLowerCase().includes(needle);
	});
};

/** A `{detail}` error body with the given status, as Django REST returns. */
export const detailError = (detail: string, status: number) =>
	HttpResponse.json({ detail }, { status });

export const notFound = (what: string) =>
	detailError(`${what} not found.`, 404);

/** The response for a page number outside the result range. */
export const invalidPage = () => detailError("Invalid page.", 404);

/**
 * Check the signed-in account holds one of the roles. Returns an error
 * response (401 when anonymous, 403 when the roles are insufficient) or null
 * when access is allowed.
 */
export const requireRole = (allowed: Role[]) => {
	const user = currentMockUser();
	if (!user) {
		return detailError("Authentication credentials were not provided.", 401);
	}
	if (!user.roles.some((role) => allowed.includes(role))) {
		return detailError(
			"You do not have permission to perform this action.",
			403
		);
	}
	return null;
};

/** Whether a page number is valid for the number of items and page size. */
export const pageInRange = (count: number, page: number, pageSize: number) =>
	page >= 1 && (page - 1) * pageSize < Math.max(count, 1);

/**
 * Validate a request body against a schema. Returns Django-style field errors
 * (`{field: [message]}`) for a 400 response, or null when the body is valid.
 */
export const validationErrors = (
	schema: ZodType,
	body: unknown
): Record<string, string[]> | null => {
	const result = schema.safeParse(body);
	if (result.success) return null;
	const errors: Record<string, string[]> = {};
	for (const issue of result.error.issues) {
		const field = String(issue.path[0] ?? "non_field_errors");
		(errors[field] ??= []).push(issue.message);
	}
	return errors;
};
