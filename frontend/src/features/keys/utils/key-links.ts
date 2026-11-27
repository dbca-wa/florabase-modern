import type { ProfileKey } from "@/shared/types";

/**
 * Where the interactive key files (DELTA .ink sessions and Lucid packages)
 * are served. They are not part of this app; as on the original site the
 * links point at the same host unless another base is configured.
 */
export const KEY_FILES_BASE_URL: string =
	import.meta.env.VITE_KEY_FILES_BASE_URL ?? "";

/** The staff profiles site that author credits link to. */
export const STAFF_PROFILES_URL: string =
	import.meta.env.VITE_STAFF_PROFILES_URL ??
	"https://science-profiles.dbca.wa.gov.au";

/** A link to a key file, or any site-relative key resource, on the key host. */
export const keyFileUrl = (path: string): string =>
	path.startsWith("/") ? `${KEY_FILES_BASE_URL}${path}` : path;

/** The WAGenera session for one family. */
export const wageneraFamilyUrl = (nameId: number): string =>
	keyFileUrl(`/keys/wagenera/ink/${nameId}.ink`);

/** The file that starts a key attached to a name. */
export const profileKeyUrl = (key: ProfileKey): string => {
	const project = key.project_code.toLowerCase();
	return project === "wagenera"
		? wageneraFamilyUrl(key.name_id)
		: keyFileUrl(`/science/key/${project}/${key.filename}`);
};

/** A staff member's profile page. */
export const staffProfileUrl = (staffId: number): string =>
	`${STAFF_PROFILES_URL}/staff/${staffId}`;
