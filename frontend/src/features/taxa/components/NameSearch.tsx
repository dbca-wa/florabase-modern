import { useMemo, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { NothingFound } from "@/shared/components/feedback/NothingFound";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { useNameSearch } from "../hooks/useNames";
import {
	advancedSearchDefaults,
	advancedSearchSchema,
	isEmptySearch,
	searchValuesFromParams,
	type AdvancedSearchOutput,
} from "../schemas/search.schema";
import {
	SEARCH_PAGE_SIZE,
	buildPageNav,
	pageLink,
	rowRange,
	searchSummary,
	toNameSearchParams,
	withParents,
} from "../utils/search.utils";
import { AdvancedSearchForm } from "./AdvancedSearchForm";
import { NameResultTable } from "./NameResultTable";
import { RareStatusNote } from "./RareStatusNote";
import { useSiteMetrics } from "@/shared/hooks/useSiteMetrics";
import { ResultPageNav } from "@/shared/components/navigation/ResultPageNav";

const SearchAgain = () => (
	<>
		<Link className={fbButton("outline-primary")} to="/search/advanced">
			Search again
		</Link>{" "}
		<Link className={fbButton("outline-secondary")} to="/help/searchicons">
			What are these icons?
		</Link>
	</>
);

const NOTHING_FOUND =
	"Nothing was found for your search. Please try again with different terms.";

/** The frame around results: an empty preamble keeps the page's top spacing. */
const ResultFrame = ({ children }: { children: ReactNode }) => (
	<PageLayout preamble={<Preamble>{null}</Preamble>}>{children}</PageLayout>
);

interface ResultsProps {
	params: URLSearchParams;
	page: number;
	values?: AdvancedSearchOutput;
	/** What to show when nothing matches. */
	nothingFound: ReactNode;
}

/** The numbered pages of names matching a search, with the terms searched. */
const Results = ({ params, page, values, nothingFound }: ResultsProps) => {
	const { pathname } = useLocation();
	const query = useMemo(
		() =>
			values
				? toNameSearchParams(values, page)
				: { q: params.get("q") ?? "", page, page_size: SEARCH_PAGE_SIZE },
		[values, params, page]
	);
	const { data, isPending, isError } = useNameSearch(query);
	if (isPending) return <ResultFrame>{null}</ResultFrame>;
	if (isError) {
		return (
			<ResultFrame>
				<WarningAlert variant="danger" title="Error">
					<p>The search could not be completed. Please try again.</p>
				</WarningAlert>
			</ResultFrame>
		);
	}
	if (data.count === 0) return nothingFound;
	const { first, last } = rowRange(data.count, SEARCH_PAGE_SIZE, page);
	const nav = buildPageNav(data.count, SEARCH_PAGE_SIZE, page, (target) =>
		pageLink(pathname, params, target)
	);
	const summary = values ? searchSummary(values) : [];
	return (
		<ResultFrame>
			<h1 className="sr-only">Search results</h1>
			<p className="mt-0 mb-4 text-fb-muted">
				Displaying records {first}–{last} of {data.count}
				{summary.length > 0 && (
					<>
						{" "}
						for your search terms:{" "}
						{summary.map((item, index) => (
							<span key={item.label}>
								{index > 0 && " "}
								<span className="inline-block rounded-fb bg-fb-secondary px-[0.65em] py-[0.4em] align-baseline text-[0.75em] leading-none font-normal whitespace-nowrap text-white">
									{item.label}: {item.value}
								</span>
							</span>
						))}
					</>
				)}
				<br />
				<Link
					className={fbButton("outline-primary", "md", "my-1")}
					to="/search/advanced"
				>
					Search again
				</Link>
			</p>
			<ResultPageNav nav={nav} />
			<NameResultTable
				names={withParents(data)}
				navOptions={() => ({ familyTop: false, genusTop: false })}
			/>
			<ResultPageNav nav={nav} label="Result navigation, end of results" />
			<p className="mt-4 mb-4">
				<SearchAgain />
			</p>
			<RareStatusNote />
		</ResultFrame>
	);
};

const Lead = () => {
	const { data } = useSiteMetrics();
	return (
		<p className="mb-4 text-xl font-light">
			Search the Flora of Western Australia using extra name and descriptive
			fields not available through Search Names. The database contains over{" "}
			{data?.census_count} records of name and descriptive information on the
			state’s flora, including many lichens, bryophytes, algae and fungi.
		</p>
	);
};

interface SearchProps {
	params: URLSearchParams;
	/** A valid page number from the query string. */
	page: number;
}

/** The advanced search form, or the results when a query string is supplied. */
export const AdvancedSearch = ({ params, page }: SearchProps) => {
	const submitted = params.size > 0;
	const parsed = useMemo(
		() => advancedSearchSchema.safeParse(searchValuesFromParams(params)),
		[params]
	);
	const values = parsed.success ? parsed.data : advancedSearchDefaults;
	const empty = !parsed.success || isEmptySearch(values);
	const form = (notice: "none" | "empty" | "nothing") => (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle subtitle="Advanced Search">
						Search the Western Australian Flora
					</PageTitle>
				</Preamble>
			}
		>
			{notice === "nothing" && (
				<WarningAlert>
					<p>{NOTHING_FOUND}</p>
				</WarningAlert>
			)}
			<Lead />
			{notice === "empty" && (
				<WarningAlert
					variant="danger"
					title="Error"
					dismissible
					id="form-message"
				>
					<p>More search terms required, please try again.</p>
				</WarningAlert>
			)}
			<AdvancedSearchForm
				key={params.toString()}
				values={values}
				valid={submitted}
			/>
			<p className="mb-4">
				Alternatively, you can{" "}
				<Link to="/browse/family">browse the taxonomic hierarchy</Link> for
				information on plant families, genera and species.
			</p>
		</PageLayout>
	);
	if (!submitted) return form("none");
	if (empty) return form("empty");
	return (
		<Results
			params={params}
			page={page}
			values={values}
			nothingFound={form("nothing")}
		/>
	);
};

/** Results of the quick search in the header. */
export const QuickSearch = ({ params, page }: SearchProps) => {
	const q = (params.get("q") ?? "").trim();
	if (!q) {
		return (
			<ResultFrame>
				<WarningAlert title="Error">
					<p>More search terms required, please try again.</p>
				</WarningAlert>
				<p className="mt-4 mb-4">
					<SearchAgain />
				</p>
				<RareStatusNote />
			</ResultFrame>
		);
	}
	return (
		<Results
			params={params}
			page={page}
			nothingFound={<NothingFound>{NOTHING_FOUND}</NothingFound>}
		/>
	);
};
