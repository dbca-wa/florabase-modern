import { describe, it, expect } from "vitest";
import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { FloraStatistics, Paginated, Name } from "@/shared/types";

// Proves apiClient requests resolve against the MSW handlers wired in test setup.
describe("mock API", () => {
	it("resolves a simple GET through MSW", async () => {
		const stats = await apiClient.get<FloraStatistics>(
			ENDPOINTS.STATISTICS.SUMMARY
		);
		expect(stats.total_names).toBeGreaterThan(0);
	});

	it("applies search and pagination params", async () => {
		const page = await apiClient.get<Paginated<Name>>(ENDPOINTS.NAMES.SEARCH, {
			params: { search: "Banksia" },
		});
		expect(page.count).toBe(1);
		expect(page.results[0].genus).toBe("Banksia");
	});

	it("maps a 404 to an ApiError", async () => {
		await expect(apiClient.get(ENDPOINTS.NAMES.DETAIL(9999))).rejects.toMatchObject(
			{ status: 404 }
		);
	});
});
