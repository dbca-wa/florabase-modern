// app/storage.config.ts
export const STORAGE_CONFIG = {
	// Storage keys - add as you need them
	KEYS: {
		// UI State
		THEME: "florabase_theme",

		// AUTH_TOKEN: "florabase_auth_token",
		// USER_PREFERENCES: "florabase_user_preferences",
		// SEARCH_HISTORY: "florabase_search_history",
	},

	// Storage prefixes
	PREFIXES: {
		LOCAL: "florabase_local_",
		SESSION: "florabase_session_",
	},

	// TTL settings
	TTL: {
		THEME_SETTINGS: 30 * 24 * 60 * 60 * 1000, // 30 days

		// USER_PREFERENCES: 7 * 24 * 60 * 60 * 1000, // 7 days
		// SEARCH_RESULTS: 5 * 60 * 1000, // 5 minutes
	},

	SECURITY: {
		ENCRYPT_SENSITIVE_DATA: false, // simple versioon
		ENCRYPTION_KEY: "florabase-storage-key-2025",
	},

	// Version for future migrations
	VERSION: "1.0.0",
} as const;
