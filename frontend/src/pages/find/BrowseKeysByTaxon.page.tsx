import { useParams } from "react-router";
import { NameKeyList, useNameKeys } from "@/features/keys";
import { CensusName } from "@/features/taxa";
import { NothingFound } from "@/shared/components/feedback/NothingFound";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** The identification keys attached to one name. */
const BrowseKeysByTaxonPage = () => {
	const { taxon } = useParams<{ taxon?: string }>();
	const id = taxon && /^\d+$/.test(taxon) ? taxon : undefined;
	const { data, isPending, isError } = useNameKeys(id);
	if (!id || isError || (data && data.keys.length === 0)) {
		return (
			<NothingFound>
				Nothing was found for your search. Please try again with different
				terms.
			</NothingFound>
		);
	}
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle subtitle={data ? <CensusName name={data.name} /> : " "}>
						Keys
					</PageTitle>
				</Preamble>
			}
		>
			{!isPending && <NameKeyList data={data} />}
		</PageLayout>
	);
};

export default BrowseKeysByTaxonPage;
