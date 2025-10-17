import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { cn } from "@/shared/utils";

interface Article {
	id: number;
	title_html: string;
	authors_reference: string;
	has_abstract: boolean;
	abstract?: string;
	has_pdf: boolean;
	pdf_uri?: string;
	is_corrigendum: boolean;
	has_corrigendum: boolean;
	corrigendum_id?: number;
	corrigendum_reference_id?: number;
	is_short_communication: boolean;
}

interface Issue {
	id: number;
	title: string;
	breadcrumb_title: string;
	publication_date: string;
	permalink: string;
	volume: number;
	volumeId: number;
	articles: Article[];
}

const NuytsiaSidebar = () => {
	const navigate = useNavigate();
	const journalCoverImage = "/images/nuytsia-cover.jpg"; // Mock image path

	return (
		<Card className="bg-light mt-5 mt-lg-0">
			<img
				src={journalCoverImage}
				className="img-fluid card-img-top"
				title="Nuytsia Journal Cover"
				alt="Nuytsia - The journal of the Western Australian Herbarium"
				onError={(e) => {
					// Fallback for missing image
					e.currentTarget.style.display = "none";
				}}
			/>
			<div className="list-group list-group-flush border-top-0">
				<Button
					variant="ghost"
					onClick={() => navigate("/nuytsia")}
					className="list-group-item list-group-item-action justify-start rounded-none border-0 min-h-[44px] touch-manipulation"
				>
					<em>Nuytsia</em> Home
				</Button>
				<Button
					variant="ghost"
					onClick={() => navigate("/nuytsia/current")}
					className="list-group-item list-group-item-action justify-start rounded-none border-0 min-h-[44px] touch-manipulation"
				>
					Current Issue
				</Button>
				<Button
					variant="ghost"
					onClick={() => navigate("/nuytsia/issues")}
					className="list-group-item list-group-item-action justify-start rounded-none border-0 min-h-[44px] touch-manipulation"
				>
					All Issues
				</Button>
				<Button
					variant="ghost"
					onClick={() => navigate("/nuytsia/search")}
					className="list-group-item list-group-item-action justify-start rounded-none border-0 min-h-[44px] touch-manipulation"
				>
					<strong>Search</strong> <em>Nuytsia</em>
				</Button>
				<Button
					variant="ghost"
					onClick={() => navigate("/nuytsia/authors")}
					className="list-group-item list-group-item-action justify-start rounded-none border-0 min-h-[44px] touch-manipulation"
				>
					For Authors
				</Button>
				<Button
					variant="ghost"
					onClick={() => navigate("/nuytsia/resources")}
					className="list-group-item list-group-item-action justify-start rounded-none border-0 min-h-[44px] touch-manipulation"
				>
					Other Resources
				</Button>
				<Button
					variant="ghost"
					onClick={() => navigate("/nuytsia/contact")}
					className="list-group-item list-group-item-action justify-start rounded-none border-0 min-h-[44px] touch-manipulation"
				>
					Contact <em>Nuytsia</em>
				</Button>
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
					.{" "}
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

const ArticleSummary = ({ article }: { article: Article }) => {
	const navigate = useNavigate();
	const [showAbstract, setShowAbstract] = useState(false);

	return (
		<div className="mb-4">
			{/* Corrigendum Badge */}
			{article.is_corrigendum && (
				<p className="mt-3 mb-1">
					<Badge variant="secondary" className="text-uppercase">
						Corrigendum
					</Badge>
				</p>
			)}

			{/* Article Title */}
			<h3
				className={cn("h4", article.is_corrigendum ? "mt-0" : "mt-3")}
				dangerouslySetInnerHTML={{ __html: article.title_html }}
			/>

			{/* Authors */}
			<p
				className="mb-2 p-0"
				dangerouslySetInnerHTML={{ __html: article.authors_reference }}
			/>

			{/* Action Buttons */}
			<div
				className="btn-group mb-0 flex flex-wrap gap-1 sm:gap-0"
				role="group"
				aria-label="Article navigation buttons"
			>
				{/* Abstract Button - Only for non-short communications */}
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

				{/* Details Button */}
				<Button
					variant="outline"
					size="sm"
					className="min-h-[44px] touch-manipulation"
					onClick={() => navigate(`/nuytsia/article/${article.id}`)}
				>
					Details
				</Button>

				{/* PDF Button */}
				{article.has_pdf ? (
					<Button
						variant="outline"
						size="sm"
						asChild
						className="min-h-[44px] touch-manipulation"
					>
						<a
							href={article.pdf_uri}
							target="_blank"
							rel="noopener noreferrer"
						>
							PDF
						</a>
					</Button>
				) : (
					<Button
						variant="outline"
						size="sm"
						disabled
						className="min-h-[44px] touch-manipulation"
						title="PDF unavailable"
					>
						PDF
					</Button>
				)}

				{/* Corrigendum Links */}
				{article.has_corrigendum && article.corrigendum_id && (
					<Button
						variant="outline"
						size="sm"
						className="min-h-[44px] touch-manipulation"
						onClick={() =>
							navigate(
								`/nuytsia/article/${article.corrigendum_id}`
							)
						}
					>
						Corrigendum
					</Button>
				)}

				{article.is_corrigendum && article.corrigendum_reference_id && (
					<Button
						variant="outline"
						size="sm"
						className="min-h-[44px] touch-manipulation"
						onClick={() =>
							navigate(
								`/nuytsia/article/${article.corrigendum_reference_id}`
							)
						}
					>
						Original Article
					</Button>
				)}
			</div>

			{/* Collapsible Abstract */}
			{article.has_abstract && showAbstract && (
				<div className="mt-3">
					<Card className="bg-transparent border-light-subtle">
						<CardContent className="p-4">
							<div
								dangerouslySetInnerHTML={{
									__html: article.abstract || "",
								}}
							/>
						</CardContent>
					</Card>
				</div>
			)}
		</div>
	);
};

const NuytsiaIssueDetailPage = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const [issue, setIssue] = useState<Issue | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Mock data - in real app this would be an API call
		const mockIssue: Issue = {
			id: parseInt(id || "1"),
			title: "Nuytsia 34(1)",
			breadcrumb_title: "Issue 1 (2023)",
			publication_date: "15 December 2023",
			permalink: `https://florabase.dbca.wa.gov.au/nuytsia/issues/${id}`,
			volume: 34,
			volumeId: 34,
			articles: [
				{
					id: 1,
					title_html:
						"New species of <em>Eucalyptus</em> (Myrtaceae) from the Pilbara region of Western Australia",
					authors_reference:
						"M.D. Barrett, K.R. Thiele & M.G. Neyland",
					has_abstract: true,
					abstract:
						"Three new species of <em>Eucalyptus</em> are described from the Pilbara region of Western Australia. <em>Eucalyptus pilbarensis</em> M.D.Barrett & K.R.Thiele, <em>E. fortescuensis</em> M.D.Barrett & K.R.Thiele, and <em>E. karajinensis</em> M.D.Barrett & K.R.Thiele are distinguished from related species by their distinctive bark, leaf, bud, flower and fruit characteristics.",
					has_pdf: true,
					pdf_uri: "/nuytsia/pdf/article-1.pdf",
					is_corrigendum: false,
					has_corrigendum: false,
					is_short_communication: false,
				},
				{
					id: 2,
					title_html:
						"A taxonomic revision of <em>Acacia</em> sect. <em>Phyllodineae</em> (Leguminosae: Mimosoideae) in Western Australia",
					authors_reference: "B.R. Maslin & J.T. Hunter",
					has_abstract: true,
					abstract:
						"A comprehensive taxonomic revision of <em>Acacia</em> section <em>Phyllodineae</em> in Western Australia is presented. Twenty-three species are recognised, including five new species and two new combinations.",
					has_pdf: true,
					pdf_uri: "/nuytsia/pdf/article-2.pdf",
					is_corrigendum: false,
					has_corrigendum: false,
					is_short_communication: false,
				},
				{
					id: 3,
					title_html:
						"Short Communication: New records of <em>Drosera</em> (Droseraceae) from the Great Western Woodlands",
					authors_reference: "A.P. Brown & G.J. Keighery",
					has_abstract: false,
					has_pdf: true,
					pdf_uri: "/nuytsia/pdf/article-3.pdf",
					is_corrigendum: false,
					has_corrigendum: false,
					is_short_communication: true,
				},
				{
					id: 4,
					title_html:
						"Corrigendum: Taxonomic notes on <em>Banksia</em> ser. <em>Dryandra</em> (Proteaceae)",
					authors_reference: "K.R. Thiele",
					has_abstract: false,
					has_pdf: true,
					pdf_uri: "/nuytsia/pdf/article-4.pdf",
					is_corrigendum: true,
					has_corrigendum: false,
					corrigendum_reference_id: 15,
					is_short_communication: false,
				},
			],
		};

		// Simulate loading
		setTimeout(() => {
			setIssue(mockIssue);
			setLoading(false);
		}, 500);
	}, [id]);

	if (loading) {
		return (
			<div className="container mt-5">
				<div className="row">
					<div className="col-auto col-lg-8 order-1 order-lg-2">
						<div className="text-center py-5">
							<p>Loading issue...</p>
						</div>
					</div>
					<div className="col col-lg-4 order-2 order-lg-1">
						<NuytsiaSidebar />
					</div>
				</div>
			</div>
		);
	}

	if (!issue) {
		return (
			<div className="container mt-5">
				<div className="row">
					<div className="col-auto col-lg-8 order-1 order-lg-2">
						<div className="text-center py-5">
							<h2>Issue Not Found</h2>
							<p>The requested issue could not be found.</p>
							<Button onClick={() => navigate("/nuytsia/issues")}>
								Return to All Issues
							</Button>
						</div>
					</div>
					<div className="col col-lg-4 order-2 order-lg-1">
						<NuytsiaSidebar />
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-auto col-lg-8 order-1 order-lg-2">
					{/* Breadcrumb Navigation */}
					<nav aria-label="Breadcrumb" className="mb-4">
						<ol className="breadcrumb">
							<li className="breadcrumb-item">
								<Button
									variant="link"
									onClick={() => navigate("/nuytsia")}
									className="p-0 h-auto text-blue-600 underline touch-manipulation"
								>
									<em>Nuytsia</em>
								</Button>
							</li>
							<li className="breadcrumb-item">
								<Button
									variant="link"
									onClick={() => navigate("/nuytsia/issues")}
									className="p-0 h-auto text-blue-600 underline touch-manipulation"
								>
									All Issues
								</Button>
							</li>
							<li className="breadcrumb-item">
								<Button
									variant="link"
									onClick={() =>
										navigate(
											`/nuytsia/volumes/${issue.volumeId}`
										)
									}
									className="p-0 h-auto text-blue-600 underline touch-manipulation"
								>
									Volume {issue.volume}
								</Button>
							</li>
							<li className="breadcrumb-item text-gray-600">
								{issue.breadcrumb_title}
							</li>
						</ol>
					</nav>

					{/* Issue Title and Metadata */}
					<h2 className="display-6 mb-1">{issue.title}</h2>
					<h3 className="h5 text-secondary mt-0 mb-1">
						Issue Date: {issue.publication_date}
					</h3>
					<div className="small mb-4">
						<div className="text-body-secondary">
							Permalink: {issue.permalink}
						</div>
					</div>

					{/* Articles List */}
					<div className="space-y-6">
						{issue.articles.map((article) => (
							<ArticleSummary
								key={article.id}
								article={article}
							/>
						))}
					</div>
				</main>

				{/* Sidebar */}
				<div className="col col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar />
				</div>
			</div>
		</div>
	);
};

export default NuytsiaIssueDetailPage;
