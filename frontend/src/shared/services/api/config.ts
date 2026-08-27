// API configuration - all in one place.
//
// In development the API runs on a separate port, so the base URL comes from an
// env var (with a local default). In production the frontend and backend share
// an origin behind ingress routing (/api -> backend), so the API URL is derived
// from the current origin at runtime. One built image then works across
// environments without rebuilding.

const getProductionApiUrl = (): string => {
	if (typeof window !== "undefined") {
		return `${window.location.origin}/api/v1`;
	}
	// Non-browser context (tests, SSR) - no API URL available.
	return "";
};

// BASE_URL never has a trailing slash. Endpoints always start with a leading
// slash. This prevents double-slash issues when concatenating.
const rawBaseUrl = import.meta.env.DEV
	? import.meta.env.VITE_DEV_BACKEND_API_URL || "http://127.0.0.1:8000/api/v1"
	: getProductionApiUrl();

export const API_CONFIG = {
	// Base URL - guaranteed no trailing slash.
	BASE_URL: rawBaseUrl.replace(/\/+$/, ""),

	// Request configuration.
	TIMEOUT: 30000,
} as const;
