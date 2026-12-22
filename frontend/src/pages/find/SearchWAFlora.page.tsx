import { useSearchParams } from "react-router";
import { AdvancedSearch, pageFromParams } from "@/features/taxa";
import { Error400Page } from "@/shared/components/feedback/ErrorStatus";

/**
 * The advanced name search. Without a query string it shows the form; with
 * one, as the original site does, it shows the matching names.
 */
const SearchWAFloraPage = () => {
	const [params] = useSearchParams();
	const page = pageFromParams(params);
	if (page === null) return <Error400Page />;
	return <AdvancedSearch params={params} page={page} />;
};

export default SearchWAFloraPage;
