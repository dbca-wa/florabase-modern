import { useSearchParams } from "react-router";
import { QuickSearch, pageFromParams } from "@/features/taxa";
import { Error400Page } from "@/shared/components/feedback/ErrorStatus";

/** Names matching the quick search in the page header. */
const SearchNameResultPage = () => {
	const [params] = useSearchParams();
	const page = pageFromParams(params);
	if (page === null) return <Error400Page />;
	return <QuickSearch params={params} page={page} />;
};

export default SearchNameResultPage;
