import { CuratedKeys, useKeys } from "@/features/keys";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** The curated list of interactive identification keys. */
const BrowseInteractiveFloraKeysPage = () => {
	const { data } = useKeys();
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Interactive Keys</PageTitle>
				</Preamble>
			}
		>
			<CuratedKeys data={data} />
		</PageLayout>
	);
};

export default BrowseInteractiveFloraKeysPage;
