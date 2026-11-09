import { useParams } from "react-router";
import { FamiliesByLetter, FamilyGenera } from "@/features/taxa";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import Error404Page from "@/pages/Error404.page";

/**
 * Family browsing by letter (/browse/family/m) or by family id
 * (/browse/family/22735), which lists the family's genera.
 */
const BrowseWAFloraAlphabeticalResult = () => {
	const { id = "a" } = useParams<{ id: string }>();
	const isLetter = /^[A-Za-z]$/.test(id);
	const isId = /^\d+$/.test(id);
	if (!isLetter && !isId) return <Error404Page />;
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Browse the Western Australian Flora</PageTitle>
				</Preamble>
			}
		>
			{isLetter ? (
				<FamiliesByLetter letter={id.toLowerCase()} />
			) : (
				<FamilyGenera id={id} />
			)}
		</PageLayout>
	);
};

export default BrowseWAFloraAlphabeticalResult;
