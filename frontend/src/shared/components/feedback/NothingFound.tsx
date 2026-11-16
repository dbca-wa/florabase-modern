import type { ReactNode } from "react";
import { Preamble } from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { WarningAlert } from "./WarningAlert";

/**
 * The page shown when a requested record does not exist or a search finds
 * nothing. As on the original site the warning sits directly in the grid row,
 * so it runs into the container's gutters.
 */
export const NothingFound = ({
	children = "Nothing was found to display.",
}: {
	/** The message shown in the warning. */
	children?: ReactNode;
}) => (
	<>
		<Preamble>
			<PageTitle>Nothing Found</PageTitle>
		</Preamble>
		<div id="main-container" className="container-fb">
			<div className="-mx-3 flex flex-wrap">
				<WarningAlert className="mb-4 w-full shrink-0">
					<p>{children}</p>
				</WarningAlert>
			</div>
		</div>
	</>
);
