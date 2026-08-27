import { useQuery } from "@tanstack/react-query";
import { statisticsService } from "../services/statistics.service";

export const floraStatisticsKeys = {
	all: ["flora-statistics"] as const,
	summary: () => [...floraStatisticsKeys.all, "summary"] as const,
};

/** Fetches the flora statistics summary for the statistics page. */
export const useFloraStatistics = () =>
	useQuery({
		queryKey: floraStatisticsKeys.summary(),
		queryFn: statisticsService.getSummary,
		staleTime: 10 * 60 * 1000,
	});
