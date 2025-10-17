import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

interface SearchFormData {
	authors: string;
	title: string;
	abstract: string;
	publishedOn: string;
	volume: string;
	part: string;
}

interface SearchResult {
	id: number;
	title_html: string;
	authors_reference: string;
	has_abstract: boolean;
	has_pdf: boolean;
	is_corrigendum: boolean;
	is_short_communication: boolean;
	abstract?: string;
	pdf_uri?: string;
	volume: number;
	part?: number;
	pages: string;
	publication_date: string;
}

const SearchNuytsiaPage = () => {
	const [formData, setFormData] = useState<SearchFormData>({
		authors: "",
		title: "",
		abstract: "",
		publishedOn: "",
		volume: "",
		part: "",
	});

	const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
	const [hasSearched, setHasSearched] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	// Mock search results
	const mockResults: SearchResult[] = [
		{
			id: 1,
			title_html:
				"New species of <em>Eucalyptus</em> (Myrtaceae) from the Pilbara region",
			authors_reference: "M.D. Barrett, K.R. Thiele & M.G. Neyland",
			has_abstract: true,
			has_pdf: true,
			is_corrigendum: false,
			is_short_communication: false,
			abstract:
				"Three new species of <em>Eucalyptus</em> are described from the Pilbara region...",
			pdf_uri: "/nuytsia/pdf/34/1",
			volume: 34,
			part: 1,
			pages: "1-45",
			publication_date: "15 December 2023",
		},
	];

	const journalCoverImage = "/images/nuytsia-cover.jpg";

	const handleInputChange = (field: keyof SearchFormData, value: string) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSearch = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setHasSearched(true);

		// Simulate API call
		setTimeout(() => {
			// Mock search logic - in real app this would be an API call
			const hasSearchTerms = Object.values(formData).some(
				(value) => value.trim() !== ""
			);
			if (hasSearchTerms) {
				setSearchResults(mockResults);
			} else {
				setSearchResults([]);
			}
			setIsLoading(false);
		}, 500);
	};

	const totalResults = searchResults.length;
	const firstRow = totalResults > 0 ? 1 : 0;
	const lastRow = totalResults;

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
						<div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 mb-4">
							<div className="col">
								<label
									htmlFor="authors"
									className="form-label text-sm font-medium"
								>
									Authors
								</label>
								<Input
									id="authors"
									type="text"
									className="min-h-[44px]"
									placeholder="Enter author names"
									value={formData.authors}
									onChange={(e) =>
										handleInputChange(
											"authors",
											e.target.value
										)
									}
								/>
							</div>
							<div className="col">
								<label
									htmlFor="title"
									className="form-label text-sm font-medium"
								>
									Title
								</label>
								<Input
									id="title"
									type="text"
									className="min-h-[44px]"
									placeholder="Enter article title"
									value={formData.title}
									onChange={(e) =>
										handleInputChange(
											"title",
											e.target.value
										)
									}
								/>
							</div>
							<div className="col">
								<label
									htmlFor="abstract"
									className="form-label text-sm font-medium"
								>
									Abstract
								</label>
								<Input
									id="abstract"
									type="text"
									className="min-h-[44px]"
									placeholder="Search in abstracts"
									value={formData.abstract}
									onChange={(e) =>
										handleInputChange(
											"abstract",
											e.target.value
										)
									}
								/>
							</div>
							<div className="col">
								<label
									htmlFor="publishedOn"
									className="form-label text-sm font-medium"
								>
									Published On
								</label>
								<Input
									id="publishedOn"
									type="date"
									className="min-h-[44px]"
									value={formData.publishedOn}
									onChange={(e) =>
										handleInputChange(
											"publishedOn",
											e.target.value
										)
									}
								/>
							</div>
							<div className="col">
								<label
									htmlFor="volume"
									className="form-label text-sm font-medium"
								>
									Volume
								</label>
								<Input
									id="volume"
									type="number"
									className="min-h-[44px]"
									placeholder="Volume number"
									value={formData.volume}
									onChange={(e) =>
										handleInputChange(
											"volume",
											e.target.value
										)
									}
								/>
							</div>
							<div className="col">
								<label
									htmlFor="part"
									className="form-label text-sm font-medium"
								>
									Part
								</label>
								<Input
									id="part"
									type="number"
									className="min-h-[44px]"
									placeholder="Part number"
									value={formData.part}
									onChange={(e) =>
										handleInputChange(
											"part",
											e.target.value
										)
									}
								/>
							</div>
						</div>

						<Button
							type="submit"
							className="min-h-[44px] touch-manipulation px-6"
							disabled={isLoading}
						>
							{isLoading ? "Searching..." : "Search"}
						</Button>
					</form>

					{/* Search Results */}
					{hasSearched && (
						<>
							{totalResults > 0 && (
								<>
									<hr className="my-5" />
									<p className="text-muted mt-0 mb-3">
										Displaying records {firstRow}–{lastRow}{" "}
										of {totalResults}.
									</p>
								</>
							)}

							{searchResults.length > 0 ? (
								<div>
									{searchResults.map((article) => (
										<ArticleSummary
											key={article.id}
											article={article}
										/>
									))}
								</div>
							) : (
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

// Article Summary Component (reused from other Nuytsia pages)
const ArticleSummary = ({ article }: { article: SearchResult }) => {
	const [showAbstract, setShowAbstract] = useState(false);

	return (
		<div className="mb-4">
			{article.is_corrigendum && (
				<p className="mt-3 mb-1">
					<span className="badge bg-secondary text-uppercase">
						Corrigendum
					</span>
				</p>
			)}

			<h3
				className={`h4 ${article.is_corrigendum ? "mt-0" : "mt-3"}`}
				dangerouslySetInnerHTML={{ __html: article.title_html }}
			/>

			<p
				className="mb-2 p-0"
				dangerouslySetInnerHTML={{ __html: article.authors_reference }}
			/>

			<p className="text-muted small mb-2">
				Volume {article.volume}
				{article.part && `, Part ${article.part}`} • Pages{" "}
				{article.pages} • {article.publication_date}
			</p>

			{/* Article navigation buttons */}
			<div
				className="btn-group mb-0 flex flex-wrap gap-1 sm:gap-0"
				role="group"
				aria-label="Article navigation buttons"
			>
				{!article.is_short_communication && (
					<Button
						variant="outline"
						size="sm"
						className="min-h-[44px] touch-manipulation"
						onClick={() => setShowAbstract(!showAbstract)}
						disabled={!article.has_abstract}
						title={
							!article.has_abstract
								? "Abstract unavailable"
								: undefined
						}
					>
						Abstract
					</Button>
				)}

				<Button
					variant="outline"
					size="sm"
					className="min-h-[44px] touch-manipulation"
					onClick={() =>
						(window.location.href = `/nuytsia/article/${article.id}`)
					}
				>
					Details
				</Button>

				<Button
					variant="outline"
					size="sm"
					className="min-h-[44px] touch-manipulation"
					onClick={() =>
						article.pdf_uri &&
						window.open(article.pdf_uri, "_blank")
					}
					disabled={!article.has_pdf}
					title={!article.has_pdf ? "PDF unavailable" : undefined}
				>
					PDF
				</Button>
			</div>

			{/* Abstract collapse */}
			{article.has_abstract && showAbstract && (
				<Card className="mt-3 bg-transparent border-light">
					<CardContent className="p-4">
						<div
							dangerouslySetInnerHTML={{
								__html: article.abstract || "",
							}}
						/>
					</CardContent>
				</Card>
			)}
		</div>
	);
};

// Nuytsia Sidebar Component (reused)
const NuytsiaSidebar = ({
	journalCoverImage,
	currentPage,
}: {
	journalCoverImage: string;
	currentPage?: string;
}) => {
	return (
		<Card className="bg-light mt-5 mt-lg-0">
			<img
				src={journalCoverImage}
				className="img-fluid card-img-top"
				title="Current issue of Nuytsia"
				alt="Nuytsia journal cover"
				onError={(e) => {
					// Fallback for missing image
					e.currentTarget.src =
						"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjcwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5OdXl0c2lhIENvdmVyPC90ZXh0Pjwvc3ZnPg==";
				}}
			/>

			<div className="list-group list-group-flush border-top-0">
				<a
					href="/nuytsia/"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-index" ? "active" : ""
					}`}
				>
					<em>Nuytsia</em> Home
				</a>
				<a
					href="/nuytsia/current"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-current" ? "active" : ""
					}`}
				>
					Current Issue
				</a>
				<a
					href="/nuytsia/issues"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-issues" ? "active" : ""
					}`}
				>
					All Issues
				</a>
				<a
					href="/nuytsia/search"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-search" ? "active" : ""
					}`}
				>
					<strong>Search</strong> <em>Nuytsia</em>
				</a>
				<a
					href="/nuytsia/authors"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-authors" ? "active" : ""
					}`}
				>
					For Authors
				</a>
				<a
					href="/nuytsia/resources"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-resources" ? "active" : ""
					}`}
				>
					Other Resources
				</a>
				<a
					href="/nuytsia/contact"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-contact" ? "active" : ""
					}`}
				>
					Contact <em>Nuytsia</em>
				</a>
			</div>

			<div className="d-flex mx-3 my-2">
				<div className="flex-shrink-0">
					<a
						className="text-reset"
						href="/nuytsia/news"
						title="Publication Alert news feed"
					>
						<i className="fa-solid fa-square-rss fa-2x"></i>
					</a>
				</div>
				<div className="flex-grow-1 ms-3">
					Subscribe to our{" "}
					<a href="/nuytsia/news" className="text-blue-600 underline">
						<strong>Publication Alert</strong> news feed
					</a>
					.
					<span className="small">
						(
						<a
							href="https://en.wikipedia.org/wiki/Web_feed"
							className="text-blue-600 underline"
						>
							What is this?
						</a>
						)
					</span>
				</div>
			</div>
		</Card>
	);
};

export default SearchNuytsiaPage;
