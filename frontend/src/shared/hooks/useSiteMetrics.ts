import { useQuery } from "@tanstack/react-query";
import { siteService } from "@/shared/services/site/site.service";

export const siteMetricKeys = {
	all: ["site-metrics"] as const,
};

/** Specimen and census counts quoted in the search introductions. */
export const useSiteMetrics = () =>
	useQuery({
		queryKey: siteMetricKeys.all,
		queryFn: siteService.getMetrics,
		staleTime: 10 * 60 * 1000,
	});
