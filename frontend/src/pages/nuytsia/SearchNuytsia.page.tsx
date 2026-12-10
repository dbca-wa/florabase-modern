import { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router";
import {
	ArticleSummary,
	NuytsiaHeading,
	NuytsiaLayout,
	SearchForm,
	useNuytsiaSearch,
	type SearchValues,
} from "@/features/nuytsia";
import { ResultPageNav } from "@/shared/components/navigation/ResultPageNav";
import { buildPageNav, pageLink } from "@/features/taxa/utils/search.utils";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import type { NuytsiaSearchParams } from "@/shared/types";
const PAGE_SIZE = 20;
const FIELDS = [
	"authors",
	"title",
	"abstract",
	"published_on",
	"volume",
	"part",
] as const;
/** Articles matching the submitted search, twenty to a page. */
const SearchNuytsiaPage = () => {
	const [searchParams] = useSearchParams();
	const navigate = useNavigate();
	const values = useMemo(() => {
		const read = (key: (typeof FIELDS)[number]) => searchParams.get(key) ?? "";
		return Object.fromEntries(
			FIELDS.map((key) => [key, read(key)])
		) as SearchValues;
	}, [searchParams]);
	const searched = FIELDS.some((key) => values[key] !== "");
	const page = Math.max(1, Number(searchParams.get("page")) || 1);
	const query = useMemo<NuytsiaSearchParams | undefined>(
		() =>
			searched
				? {
						author: values.authors || undefined,
						title: values.title || undefined,
						abstract: values.abstract || undefined,
						year: values.published_on || undefined,
						volume: values.volume || undefined,
						part: values.part || undefined,
						page,
						page_size: PAGE_SIZE,
					}
				: undefined,
		[searched, values, page]
	);
	const { data, isLoading, isError } = useNuytsiaSearch(query);
	const results = data?.results ?? [];
	const total = data?.count ?? 0;
	const firstRow = (page - 1) * PAGE_SIZE + 1;
	const lastRow = firstRow + results.length - 1;
	const nav = buildPageNav(total, PAGE_SIZE, page, (target) =>
		pageLink("/nuytsia/search", searchParams, target)
	);
	const handleSearch = (next: SearchValues) => {
		const params = new URLSearchParams();
		FIELDS.forEach((key) => {
			if (next[key]) params.set(key, next[key]);
		});
		navigate(`/nuytsia/search?${params.toString()}`);
	};
	const nothingFound =
		searched && !isLoading && (isError || results.length === 0);
	return (
		<NuytsiaLayout page="search">
			<NuytsiaHeading>Search</NuytsiaHeading>
			{nothingFound && (
				<WarningAlert>
					<p>
						Nothing was found for your search. Please try again with different
						terms.
					</p>
				</WarningAlert>
			)}
			<WarningAlert variant="info">
				<p className="mb-0">
					Volumes 1–14 are available for download via the{" "}
					<a href="https://www.biodiversitylibrary.org/bibliography/128759#/summary">
						Biodiversity Heritage Library’s (BHL) page for <em>Nuytsia</em>
					</a>
					.
				</p>
			</WarningAlert>
			<SearchForm
				key={searchParams.toString()}
				values={values}
				searched={searched && !nothingFound}
				onSearch={handleSearch}
			/>
			{results.length > 0 && (
				<>
					<hr className="my-12 border-t border-current opacity-25" />
					<p className="mt-0 mb-4 text-[rgba(33,37,41,0.75)]">
						Displaying records {firstRow}–{lastRow} of {total}.
					</p>
					<ResultPageNav nav={nav} label="Result navigation" />
					{results.map((article) => (
						<ArticleSummary key={article.id} article={article} />
					))}
					<div className="my-12" />
					<ResultPageNav nav={nav} label="Result navigation (bottom)" />
				</>
			)}
		</NuytsiaLayout>
	);
};
export default SearchNuytsiaPage;
