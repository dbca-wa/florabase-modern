import { useSearchParams } from "react-router";
import { SpecimenSearch, specimenPageFromParams } from "@/features/taxa";
import { Error400Page } from "@/shared/components/feedback/ErrorStatus";

/**
 * The herbarium specimen search, open to holders of a specimen role. Without
 * a query string it shows the form; with one it shows the matching sheets.
 */
const SearchHerbariumPage = () => {
	const [params] = useSearchParams();
	const page = specimenPageFromParams(params);
	if (page === null) return <Error400Page />;
	return <SpecimenSearch params={params} page={page} />;
};

export default SearchHerbariumPage;
