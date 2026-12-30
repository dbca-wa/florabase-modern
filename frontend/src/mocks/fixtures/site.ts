import type { SiteMetrics, SiteNotice } from "@/shared/types";

/** The counts the original site configures for the search introductions. */
export const SITE_METRICS: SiteMetrics = {
	specimen_count: 868298,
	census_count: 28060,
};

/** Notices as configured for the test site, including a past one. */
export const siteNotices: SiteNotice[] = [
	{
		title: "Database Upgrade Notice",
		content:
			"Florabase will be offline for an hour on Monday, 23 November 2026 from 2 PM (AWST) due to a database upgrade. This upgrade will keep our infrastructure up-to-date and stable. We will post additional notices here during and after the work, and we thank you for your patience.",
		start: "2026-11-19T16:00:00+08:00",
		end: "2026-11-23T15:00:00+08:00",
	},
	{
		title: "Service Notice",
		content:
			"The Western Australian Herbarium’s collections management system and census were set to read-only mode on 1 October 2025. Taxonomic updates published since this time are not being reflected in Florabase, herbarium collections, or Western Australia’s taxonomic names census (Nomos). Conservation listings displayed on Florabase may also be out of date. Please refer to DBCA’s Threatened species and communities webpage for the most recent Threatened and Priority Flora List, noting that recent taxonomic updates are similarly not included. Our database migration is moving to a staging phase. We thank you for your patience as we ensure the integrity of our biodiversity data, develop new workflows, and train staff to use the new systems. Please reach out to us if you have any questions or concerns.",
		start: "2025-12-12T09:25:00+08:00",
		end: "2027-01-01T12:00:00+08:00",
	},
];

const HOUR = 60 * 60 * 1000;

/**
 * The notices to show at a given time, in configured order. A notice is shown
 * from 12 hours before it starts (as a warning) until 2 hours after it ends; a
 * notice with no end is shown from its warning period on.
 */
export const activeNotices = (now: Date = new Date()): SiteNotice[] =>
	siteNotices.filter((notice) => {
		const shownFrom = new Date(notice.start).getTime() - 12 * HOUR;
		const shownUntil =
			notice.end === null
				? Infinity
				: new Date(notice.end).getTime() + 2 * HOUR;
		return now.getTime() >= shownFrom && now.getTime() < shownUntil;
	});
