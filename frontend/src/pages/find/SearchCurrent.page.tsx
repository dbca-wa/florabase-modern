import { useParams } from "react-router";
import { NameCurrency, useNameCurrency } from "@/features/taxa";
import { NothingFound } from "@/shared/components/feedback/NothingFound";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** Whether a name is current, with the references that explain why. */
const SearchCurrent = () => {
	const { id } = useParams<{ id: string }>();
	const { data, isPending, isError } = useNameCurrency(id);
	if (isError) return <NothingFound />;
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Name Currency</PageTitle>
				</Preamble>
			}
		>
			{isPending ? null : <NameCurrency data={data} />}
		</PageLayout>
	);
};

export default SearchCurrent;
