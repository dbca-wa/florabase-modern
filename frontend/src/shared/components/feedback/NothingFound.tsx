import { Preamble } from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { WarningAlert } from "./WarningAlert";

/**
 * The page shown when a requested record does not exist. As on the original
 * site the warning sits directly in the grid row, so it runs into the
 * container's gutters.
 */
export const NothingFound = () => (
	<>
		<Preamble>
			<PageTitle>Nothing Found</PageTitle>
		</Preamble>
		<div id="main-container" className="container-fb">
			<div className="-mx-3 flex flex-wrap">
				<WarningAlert className="mb-4 w-full shrink-0">
					<p>Nothing was found to display.</p>
				</WarningAlert>
			</div>
		</div>
	</>
);
