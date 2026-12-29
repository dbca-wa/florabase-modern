/// <reference types="vite/client" />

interface ImportMetaEnv {
	/** Host that serves the interactive key files; the same host when unset. */
	readonly VITE_KEY_FILES_BASE_URL?: string;
	/** Base address of the store holding content media; "/media" when unset. */
	readonly VITE_MEDIA_BASE_URL?: string;
	/** Base address of the staff profiles site. */
	readonly VITE_STAFF_PROFILES_URL?: string;
}
