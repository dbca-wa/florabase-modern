import { useQuery } from "@tanstack/react-query";
import { siteService } from "@/shared/services/site/site.service";

export const siteNoticeKeys = {
	all: ["site-notices"] as const,
};

/** Notices currently in effect, shown under the menu bar on every page. */
export const useSiteNotices = () =>
	useQuery({
		queryKey: siteNoticeKeys.all,
		queryFn: siteService.getNotices,
		staleTime: 5 * 60 * 1000,
	});
