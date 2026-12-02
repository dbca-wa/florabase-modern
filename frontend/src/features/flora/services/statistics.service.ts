import { apiClient, ENDPOINTS } from "@/shared/services/api";
import type { FloraStatistics, StatisticsYear } from "@/shared/types";

export const statisticsService = {
	getSummary: (): Promise<FloraStatistics> =>
		apiClient.get<FloraStatistics>(ENDPOINTS.STATISTICS.SUMMARY),
	/** The years for which statistics are published, oldest first. */
	getYears: (): Promise<number[]> =>
		apiClient.get<number[]>(ENDPOINTS.STATISTICS.YEARS),
	/** The statistics table for one year. */
	getYear: (year: number): Promise<StatisticsYear> =>
		apiClient.get<StatisticsYear>(ENDPOINTS.STATISTICS.BY_YEAR(year)),
};
