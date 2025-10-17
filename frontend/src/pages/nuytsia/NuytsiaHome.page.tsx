import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";

const NuytsiaHomePage = () => {
	const [showExtras, setShowExtras] = useState(false);

	// Mock data - in real app this would come from API
	const currentIssue = {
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
					"Three new species of <em>Eucalyptus</em> are described from the Pilbara region of Western Australia...",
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
					"A comprehensive taxonomic revision of <em>Acacia</em> section <em>Phyllodineae</em> in Western Australia...",
			},
		],
	};

	const journalCoverImage = "/images/nuytsia-cover.jpg"; // Mock image path

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Lead paragraph with collapsible content */}
					<p className="lead">
						<em>Nuytsia</em> is an open access, peer-reviewed
						journal that publishes original papers on the
						systematics, taxonomy and nomenclature of Australian
						(particularly Western Australian) plants, algae and
						fungi, especially descriptions of taxa, revisions,
						identification guides, nomenclatural and taxonomic
						issues, systematic analyses and classifications,
						censuses, and information on invasive species.
						<Button
							variant="outline"
							size="sm"
							className="ms-2 min-h-[44px] touch-manipulation"
							onClick={() => setShowExtras(!showExtras)}
						>
							{showExtras ? "Less" : "More"}
						</Button>
					</p>

					{/* Collapsible extra content */}
					{showExtras && (
						<Card className="mb-3">
							<CardContent className="p-4">
								<p className="card-text">
									<em>Nuytsia</em> was founded in 1970 and is
									named after{" "}
									<em>
										<a
											href="/browse/profile/2401"
											className="text-blue-600 underline"
										>
											Nuytsia floribunda
										</a>
									</em>{" "}
									(Christmas Tree; Moodjar; Kaanya Tree), an
									arborescent root hemiparasite endemic to
									south-west Western Australia that is of
									cultural significance to Noongar Aborigines.
									One-fifth of all published native plant
									names for Western Australia have been
									formally established in the journal,
									including over one-quarter of the
									conservation-listed taxa in the State. Refer
									to the{" "}
									<a
										href="/nuytsia/issues"
										className="text-blue-600 underline"
									>
										cumulative index
									</a>{" "}
									to scientific names published in Nuytsia for
									details, and to the{" "}
									<a
										href="https://doi.org/10.58828/nuy00989"
										className="text-blue-600 underline"
									>
										50th anniversary edition
									</a>{" "}
									for a synopsis of the journal's impact.
								</p>
								<p className="card-text">
									<em>Nuytsia</em> moved to a hybrid
									print/online publication model in 2013 and
									became an online-only publication in 2024.
									Papers are published electronically on
									Florabase by the Western Australian
									Herbarium and are freely available for
									download and distribution for{" "}
									<em>bona fide</em> scientific or educational
									use. The journal is also electronically
									available via the{" "}
									<a
										href="https://www.biodiversitylibrary.org/bibliography/128759"
										className="text-blue-600 underline"
									>
										Biodiversity Heritage Library
									</a>{" "}
									and{" "}
									<a
										href="https://library.dbca.wa.gov.au"
										className="text-blue-600 underline"
									>
										DBCA library
									</a>
									, and is also archived with the National
									edeposit database. Written permission to use
									and/or re-publish images and botanical
									illustrations must be obtained from the
									Managing{" "}
									<a
										href="mailto:nuytsia@dbca.wa.gov.au"
										className="text-blue-600 underline"
									>
										Editor
									</a>
									. A hard copy of each volume is no longer
									produced, and subscriptions no longer taken.
								</p>
								<p className="card-text">
									Opinions expressed by authors in articles
									published in <em>Nuytsia</em> are their own
									and do not necessarily represent the
									policies or views of the Department of
									Biodiversity, Conservation and Attractions.
								</p>
								<p className="card-text">
									© Copyright Department of Biodiversity,
									Conservation and Attractions. ISSN 0085-4417
									(print: 1970–2023); ISSN 2200-2790 (online).
								</p>
							</CardContent>
						</Card>
					)}

					{/* New to Nuytsia section */}
					<h2 className="mt-4 mb-3">
						New to <em>Nuytsia</em>
					</h2>

					{currentIssue.articles.length > 0 ? (
						<div>
							<p className="mb-3">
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
					<NuytsiaSidebar journalCoverImage={journalCoverImage} />
				</div>
			</div>
		</div>
	);
};

// Article Summary Component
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
}: {
	journalCoverImage: string;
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
					className="list-group-item list-group-item-action active"
				>
					<em>Nuytsia</em> Home
				</a>
				<a
					href="/nuytsia/current"
					className="list-group-item list-group-item-action"
				>
					Current Issue
				</a>
				<a
					href="/nuytsia/issues"
					className="list-group-item list-group-item-action"
				>
					All Issues
				</a>
				<a
					href="/nuytsia/search"
					className="list-group-item list-group-item-action"
				>
					<strong>Search</strong> <em>Nuytsia</em>
				</a>
				<a
					href="/nuytsia/authors"
					className="list-group-item list-group-item-action"
				>
					For Authors
				</a>
				<a
					href="/nuytsia/resources"
					className="list-group-item list-group-item-action"
				>
					Other Resources
				</a>
				<a
					href="/nuytsia/contact"
					className="list-group-item list-group-item-action"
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

export default NuytsiaHomePage;
