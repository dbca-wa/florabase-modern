import { describe, it, expect } from "vitest";
import { API_CONFIG, ENDPOINTS } from "@/shared/services/api";

// Verifies the test pipeline runs and the API module is importable and sane.
describe("api module smoke test", () => {
	it("runs the test pipeline", () => {
		expect(true).toBe(true);
	});

	it("exposes an API base URL without a trailing slash", () => {
		expect(typeof API_CONFIG.BASE_URL).toBe("string");
		expect(API_CONFIG.BASE_URL.endsWith("/")).toBe(false);
	});

	it("defines endpoint groups without an /api/v1 prefix", () => {
		expect(ENDPOINTS.NAMES.SEARCH.startsWith("/api/v1")).toBe(false);
		expect(ENDPOINTS.NAMES.DETAIL(1)).toBe("/names/1");
	});
});
