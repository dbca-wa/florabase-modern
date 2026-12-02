import { useQuery } from "@tanstack/react-query";
import { statisticsService } from "../services/statistics.service";

export const floraStatisticsKeys = {
	all: ["flora-statistics"] as const,
	summary: () => [...floraStatisticsKeys.all, "summary"] as const,
	years: () => [...floraStatisticsKeys.all, "years"] as const,
	year: (year: number) => [...floraStatisticsKeys.all, "year", year] as const,
};

/** Fetches the flora statistics summary for the statistics page. */
export const useFloraStatistics = () =>
	useQuery({
		queryKey: floraStatisticsKeys.summary(),
		queryFn: statisticsService.getSummary,
		staleTime: 10 * 60 * 1000,
	});

/** The years for which statistics are published. */
export const useStatisticsYears = () =>
	useQuery({
		queryKey: floraStatisticsKeys.years(),
		queryFn: statisticsService.getYears,
		staleTime: 10 * 60 * 1000,
	});

/** The statistics table for a year, waiting until a year is known. */
export const useStatisticsYear = (year: number | undefined) =>
	useQuery({
		queryKey: floraStatisticsKeys.year(year ?? 0),
		queryFn: () => statisticsService.getYear(year as number),
		staleTime: 10 * 60 * 1000,
		enabled: year !== undefined,
	});
