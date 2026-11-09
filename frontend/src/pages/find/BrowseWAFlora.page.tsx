import { FamiliesByLetter } from "@/features/taxa";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** Family browsing: the families beginning with A. */
const BrowseWAFlora = () => (
	<PageLayout
		preamble={
			<Preamble>
				<PageTitle>Browse the Western Australian Flora</PageTitle>
			</Preamble>
		}
	>
		<FamiliesByLetter letter="a" />
	</PageLayout>
);

export default BrowseWAFlora;
