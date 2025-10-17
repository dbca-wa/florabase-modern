import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";

interface Article {
	id: number;
	main_title: string;
	main_subtitle?: string;
	abstract?: string;
	has_abstract: boolean;
	has_pdf: boolean;
	pdf_uri?: string;
	has_bhl_url: boolean;
	bhl_url?: string;
	is_corrigendum: boolean;
	has_corrigendum: boolean;
	corrigendum_id?: number;
	corrigendum_reference_id?: number;
	short_reference: string;
	permalink: string;
	received_date?: string;
	accepted_date?: string;
	publication_date?: string;
	volumeId: number;
	volumeTitle: string;
	issueId: number;
	issueTitle: string;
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

const NuytsiaArticleDetailPage = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const [article, setArticle] = useState<Article | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Mock data - in real app this would be an API call
		const mockArticle: Article = {
			id: parseInt(id || "1"),
			main_title:
				"New species of <em>Eucalyptus</em> (Myrtaceae) from the Pilbara region of Western Australia",
			main_subtitle: "A comprehensive taxonomic study",
			abstract:
				"Three new species of <em>Eucalyptus</em> are described from the Pilbara region of Western Australia. <em>Eucalyptus pilbarensis</em> M.D.Barrett & K.R.Thiele, <em>E. fortescuensis</em> M.D.Barrett & K.R.Thiele, and <em>E. karajinensis</em> M.D.Barrett & K.R.Thiele are distinguished from related species by their distinctive bark, leaf, bud, flower and fruit characteristics. Distribution maps, habitat descriptions and conservation assessments are provided for each species.",
			has_abstract: true,
			has_pdf: true,
			pdf_uri: `/nuytsia/pdf/article-${id}.pdf`,
			has_bhl_url: true,
			bhl_url: `https://www.biodiversitylibrary.org/item/article-${id}`,
			is_corrigendum: false,
			has_corrigendum: false,
			short_reference:
				"Barrett, M.D., Thiele, K.R. & Neyland, M.G. (2023). New species of Eucalyptus (Myrtaceae) from the Pilbara region of Western Australia. Nuytsia 34: 123–145.",
			permalink: `https://florabase.dbca.wa.gov.au/nuytsia/article/${id}`,
			received_date: "15 March 2023",
			accepted_date: "28 September 2023",
			publication_date: "15 December 2023",
			volumeId: 34,
			volumeTitle: "Volume 34",
			issueId: 1,
			issueTitle: "Issue 1 (2023)",
		};

		// Simulate loading
		setTimeout(() => {
			setArticle(mockArticle);
			setLoading(false);
		}, 500);
	}, [id]);

	if (loading) {
		return (
			<div className="container mt-5">
				<div className="row">
					<div className="col-lg-8 order-1 order-lg-2">
						<div className="text-center py-5">
							<p>Loading article...</p>
						</div>
					</div>
					<div className="col-lg-4 order-2 order-lg-1">
						<NuytsiaSidebar />
					</div>
				</div>
			</div>
		);
	}

	if (!article) {
		return (
			<div className="container mt-5">
				<div className="row">
					<div className="col-lg-8 order-1 order-lg-2">
						<div className="text-center py-5">
							<h2>Article Not Found</h2>
							<p>The requested article could not be found.</p>
							<Button onClick={() => navigate("/nuytsia")}>
								Return to Nuytsia Home
							</Button>
						</div>
					</div>
					<div className="col-lg-4 order-2 order-lg-1">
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
				<main className="col-lg-8 order-1 order-lg-2">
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
									onClick={() =>
										navigate(
											`/nuytsia/volumes/${article.volumeId}`
										)
									}
									className="p-0 h-auto text-blue-600 underline touch-manipulation"
								>
									{article.volumeTitle}
								</Button>
							</li>
							<li className="breadcrumb-item">
								<Button
									variant="link"
									onClick={() =>
										navigate(
											`/nuytsia/issues/${article.issueId}`
										)
									}
									className="p-0 h-auto text-blue-600 underline touch-manipulation"
								>
									{article.issueTitle}
								</Button>
							</li>
						</ol>
					</nav>

					{/* Corrigendum Badge */}
					{article.is_corrigendum && (
						<p className="mt-4 mb-0">
							<Badge
								variant="secondary"
								className="text-uppercase"
							>
								Corrigendum
							</Badge>
						</p>
					)}

					{/* Article Title */}
					<h2
						className={`display-6 ${
							article.is_corrigendum ? "mt-0" : ""
						}`}
					>
						<span
							dangerouslySetInnerHTML={{
								__html: article.main_title,
							}}
						/>
						{article.main_subtitle && (
							<>
								<br />
								<small
									dangerouslySetInnerHTML={{
										__html: article.main_subtitle,
									}}
								/>
							</>
						)}
					</h2>

					{/* Abstract */}
					{article.has_abstract && article.abstract && (
						<p
							className="lead"
							dangerouslySetInnerHTML={{
								__html: article.abstract,
							}}
						/>
					)}

					{/* Action Buttons */}
					<div className="btn-group mb-3 flex flex-wrap gap-2 sm:gap-0">
						{/* PDF Button */}
						{article.has_pdf ? (
							<Button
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
								disabled
								className="min-h-[44px] touch-manipulation"
								title="PDF unavailable"
							>
								PDF
							</Button>
						)}

						{/* BHL Button */}
						{article.has_bhl_url ? (
							<Button
								variant="secondary"
								asChild
								className="min-h-[44px] touch-manipulation"
							>
								<a
									href={article.bhl_url}
									target="_blank"
									rel="noopener noreferrer"
								>
									<abbr title="Biodiversity Heritage Library">
										BHL
									</abbr>{" "}
									Article
								</a>
							</Button>
						) : (
							<Button
								variant="secondary"
								disabled
								className="min-h-[44px] touch-manipulation"
								title="BHL link unavailable"
							>
								Article in BHL
							</Button>
						)}

						{/* Corrigendum Links */}
						{article.is_corrigendum &&
							article.corrigendum_reference_id && (
								<Button
									variant="secondary"
									onClick={() =>
										navigate(
											`/nuytsia/article/${article.corrigendum_reference_id}`
										)
									}
									className="min-h-[44px] touch-manipulation"
								>
									Original Article
								</Button>
							)}

						{article.has_corrigendum && article.corrigendum_id && (
							<Button
								variant="secondary"
								onClick={() =>
									navigate(
										`/nuytsia/article/${article.corrigendum_id}`
									)
								}
								className="min-h-[44px] touch-manipulation"
								title="View the corrigendum article"
							>
								Corrigendum
							</Button>
						)}
					</div>

					{/* Article Metadata */}
					<div className="article_meta space-y-2">
						<div
							dangerouslySetInnerHTML={{
								__html: article.short_reference,
							}}
						/>
						<div>Permalink: {article.permalink}</div>
						{article.received_date && (
							<div>Submitted: {article.received_date}</div>
						)}
						{article.accepted_date && (
							<div>Accepted: {article.accepted_date}</div>
						)}
						{article.publication_date && (
							<div>Published: {article.publication_date}</div>
						)}
					</div>
				</main>

				{/* Sidebar */}
				<div className="col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar />
				</div>
			</div>
		</div>
	);
};

export default NuytsiaArticleDetailPage;
