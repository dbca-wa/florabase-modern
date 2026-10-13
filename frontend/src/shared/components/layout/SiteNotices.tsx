import { Fragment } from "react";
import { useSiteNotices } from "@/shared/hooks/useSiteNotices";
import { formatLongDateTime } from "@/shared/utils/date-format.utils";
import type { SiteNotice } from "@/shared/types";
import { SquareExclamationIcon } from "../icons";

const periodText = (notice: SiteNotice, now: Date): string => {
	const started = new Date(notice.start) <= now;
	let text = `The notice period ${started ? "started" : "will start"} at ${formatLongDateTime(notice.start)}`;
	if (notice.end) {
		const ended = new Date(notice.end) <= now;
		text += ` and ${ended ? "ended" : "will end"} at ${formatLongDateTime(notice.end)}`;
	}
	return `${text}.`;
};

/** The warning band listing the site notices currently in effect. */
const SiteNotices = () => {
	const { data: notices } = useSiteNotices();
	if (!notices || notices.length === 0) return null;
	const now = new Date();

	return (
		<div
			role="region"
			aria-label="Site notices"
			className="flex bg-fb-notice-bg p-4 text-fb-notice-text print:hidden"
		>
			<div className="container-fb flex">
				<SquareExclamationIcon className="box-content h-8 w-7 shrink-0 self-start pt-4" />
				<div className="p-4 [&>:first-child]:mt-0 [&>:last-child]:mb-0">
					{notices.map((notice) => (
						<Fragment key={`${notice.title}-${notice.start}`}>
							<h3 className="mt-0 mb-4 text-xl/[1.2] text-inherit">
								{notice.title}
							</h3>
							<p>{notice.content}</p>
							<p className="text-sm">{periodText(notice, now)}</p>
						</Fragment>
					))}
				</div>
			</div>
		</div>
	);
};

export default SiteNotices;
