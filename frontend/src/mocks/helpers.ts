import type { Paginated } from "@/shared/types";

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
