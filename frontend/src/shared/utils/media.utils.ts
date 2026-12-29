/** Base address of the store holding content media (photographs, PDFs). */
export const MEDIA_BASE_URL: string = (
	import.meta.env.VITE_MEDIA_BASE_URL || "/media"
).replace(/\/+$/, "");

const ABSOLUTE_URL = /^https?:\/\//i;

/**
 * Resolves a site-relative media path (for example `/science/timage/85ic1.jpg`)
 * against the media base URL. Absolute http(s) URLs are returned unchanged.
 */
export const mediaUrl = (
	path: string,
	base: string = MEDIA_BASE_URL
): string => {
	if (ABSOLUTE_URL.test(path)) return path;
	const trimmedBase = base.replace(/\/+$/, "");
	return `${trimmedBase}/${path.replace(/^\/+/, "")}`;
};
