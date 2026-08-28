import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { useNuytsiaSearch } from "@/features/nuytsia";
import { NuytsiaSidebar } from "./components/NuytsiaSidebar";
import { ArticleSummary } from "./components/ArticleSummary";

const SearchNuytsiaPage = () => {
	const [query, setQuery] = useState("");
	const [submittedQuery, setSubmittedQuery] = useState("");

	const { data, isLoading, isError, isFetching } = useNuytsiaSearch(
		submittedQuery ? { search: submittedQuery } : undefined
	);

	const journalCoverImage = "/images/nuytsia-cover.jpg";
	const results = data?.results ?? [];
	const totalResults = data?.count ?? 0;
	const hasSearched = !!submittedQuery;

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault();
		setSubmittedQuery(query.trim());
	};

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Page Title */}
					<h2 className="display-6 mb-4">
						<strong>Search</strong> <em>Nuytsia</em>
					</h2>

					{/* Info Alert */}
					<Alert className="mb-4">
						<div className="flex items-start gap-3">
							<i className="fa-duotone fa-square-info fa-fw fa-2x text-blue-500"></i>
							<AlertDescription>
								Volumes 1–14 are available for download via the{" "}
								<a
									href="https://www.biodiversitylibrary.org/bibliography/128759#/summary"
									className="text-blue-600 underline font-medium"
								>
									Biodiversity Heritage Library's (BHL) page
									for <em>Nuytsia</em>
								</a>
								.
							</AlertDescription>
						</div>
					</Alert>

					{/* Search Form */}
					<form onSubmit={handleSearch} className="mb-5">
						<label
							htmlFor="nuytsia-search"
							className="form-label text-sm font-medium"
						>
							Search articles
						</label>
						<div className="flex flex-col gap-3 sm:flex-row">
							<Input
								id="nuytsia-search"
								type="search"
								className="min-h-[44px]"
								placeholder="Search titles and abstracts"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
							/>
							<Button
								type="submit"
								className="min-h-[44px] touch-manipulation px-6"
								disabled={isFetching}
							>
								{isFetching ? "Searching…" : "Search"}
							</Button>
						</div>
					</form>

					{/* Search Results */}
					{hasSearched && (
						<>
							{isLoading && <p>Searching…</p>}

							{isError && (
								<p>
									The search could not be completed right now.
								</p>
							)}

							{!isLoading && !isError && totalResults > 0 && (
								<>
									<hr className="my-5" />
									<p className="text-muted mt-0 mb-3">
										Displaying {results.length} of{" "}
										{totalResults} record
										{totalResults === 1 ? "" : "s"}.
									</p>
									<div>
										{results.map((article) => (
											<ArticleSummary
												key={article.id}
												article={article}
											/>
										))}
									</div>
								</>
							)}

							{!isLoading && !isError && totalResults === 0 && (
								<div className="text-center py-5">
									<p className="text-muted">
										No articles found matching your search
										criteria.
									</p>
									<p className="text-muted">
										Try adjusting your search terms or
										browse all issues.
									</p>
								</div>
							)}
						</>
					)}
				</main>

				{/* Sidebar */}
				<div className="col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar
						journalCoverImage={journalCoverImage}
						currentPage="nuytsia-search"
					/>
				</div>
			</div>
		</div>
	);
};

export default SearchNuytsiaPage;
