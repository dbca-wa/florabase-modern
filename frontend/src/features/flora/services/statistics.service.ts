import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { FloraStatistics } from "@/shared/types";

export const statisticsService = {
	getSummary: (): Promise<FloraStatistics> =>
		apiClient.get<FloraStatistics>(ENDPOINTS.STATISTICS.SUMMARY),
};
