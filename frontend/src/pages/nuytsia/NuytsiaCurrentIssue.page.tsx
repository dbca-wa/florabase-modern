import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";

const NuytsiaCurrentIssuePage = () => {
	// Mock data - in real app this would come from API
	const currentIssue = {
		main_title: "Current Issue",
		main_subtitle: "Volume 34 (2023)",
		publication_date: "15 December 2023",
		articles: [
			{
				id: 1,
				title_html:
					"New species of <em>Eucalyptus</em> (Myrtaceae) from the Pilbara region of Western Australia",
				authors_reference: "M.D. Barrett, K.R. Thiele & M.G. Neyland",
				has_abstract: true,
				has_pdf: true,
				is_corrigendum: false,
				is_short_communication: false,
				abstract:
					"Three new species of <em>Eucalyptus</em> are described from the Pilbara region of Western Australia. <em>Eucalyptus pilbarensis</em> M.D.Barrett & K.R.Thiele is a mallee or small tree to 8 m high, distinguished by its smooth white bark, narrow-lanceolate to lanceolate adult leaves, sessile to shortly pedicellate buds in clusters of 7–11, urceolate to barrel-shaped fruits, and restriction to rocky hills and breakaways in the Pilbara region.",
				pdf_uri: "/nuytsia/pdf/34/1",
			},
			{
				id: 2,
				title_html:
					"A taxonomic revision of <em>Acacia</em> sect. <em>Phyllodineae</em> (Leguminosae: Mimosoideae) in Western Australia",
				authors_reference: "B.R. Maslin & J.T. Hunter",
				has_abstract: true,
				has_pdf: true,
				is_corrigendum: false,
				is_short_communication: false,
				abstract:
					"A comprehensive taxonomic revision of <em>Acacia</em> section <em>Phyllodineae</em> in Western Australia is presented. The section comprises 47 species, of which 12 are newly described. All species are endemic to Western Australia and most are restricted to the south-west of the State.",
				pdf_uri: "/nuytsia/pdf/34/2",
			},
			{
				id: 3,
				title_html:
					"Corrigendum: Notes on <em>Grevillea</em> (Proteaceae) from the Great Western Woodlands",
				authors_reference: "P.M. Olde & N.R. Marriott",
				has_abstract: false,
				has_pdf: true,
				is_corrigendum: true,
				is_short_communication: false,
				corrigendum_reference_id: 45,
				pdf_uri: "/nuytsia/pdf/34/3",
			},
			{
				id: 4,
				title_html:
					"Short Communication: First record of <em>Hakea bucculenta</em> (Proteaceae) from the Wheatbelt region",
				authors_reference: "S.J. Patrick & R.L. Davis",
				has_abstract: false,
				has_pdf: true,
				is_corrigendum: false,
				is_short_communication: true,
				pdf_uri: "/nuytsia/pdf/34/4",
			},
		],
	};

	const journalCoverImage = "/images/nuytsia-cover-34.jpg"; // Mock image path

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Page Title */}
					<h2 className="display-6 mb-4">
						{currentIssue.main_title}
						{currentIssue.main_subtitle && (
							<>
								<br />
								<small>{currentIssue.main_subtitle}</small>
							</>
						)}
					</h2>

					{/* Current Issue Content */}
					{currentIssue.articles.length > 0 ? (
						<div>
							<p className="mb-4">
								Published on {currentIssue.publication_date}.
							</p>
							{currentIssue.articles.map((article) => (
								<ArticleSummary
									key={article.id}
									article={article}
								/>
							))}
						</div>
					) : (
						<p>There were no records found for your search.</p>
					)}
				</main>

				{/* Sidebar */}
				<div className="col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar
						journalCoverImage={journalCoverImage}
						currentPage="nuytsia-current"
					/>
				</div>
			</div>
		</div>
	);
};

// Article Summary Component (reused from NuytsiaHome)
interface Article {
	id: number;
	title_html: string;
	authors_reference: string;
	has_abstract: boolean;
	has_pdf: boolean;
	is_corrigendum: boolean;
	is_short_communication: boolean;
	abstract?: string;
	pdf_uri?: string;
	corrigendum_id?: number;
	corrigendum_reference_id?: number;
	has_corrigendum?: boolean;
}

const ArticleSummary = ({ article }: { article: Article }) => {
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

			{/* Article navigation buttons - mobile-optimized */}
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

				{article.has_corrigendum && (
					<Button
						variant="outline"
						size="sm"
						className="min-h-[44px] touch-manipulation"
						onClick={() =>
							(window.location.href = `/nuytsia/article/${article.corrigendum_id}`)
						}
					>
						Corrigendum
					</Button>
				)}

				{article.is_corrigendum && (
					<Button
						variant="outline"
						size="sm"
						className="min-h-[44px] touch-manipulation"
						onClick={() =>
							(window.location.href = `/nuytsia/article/${article.corrigendum_reference_id}`)
						}
					>
						Original Article
					</Button>
				)}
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

// Nuytsia Sidebar Component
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

export default NuytsiaCurrentIssuePage;
