import { useParams, useNavigate, Link } from "react-router";
import { Button } from "@/shared/components/ui/button";
import { useNuytsiaArticle } from "@/features/nuytsia";
import { NuytsiaSidebar } from "./components/NuytsiaSidebar";
import { formatAuthors, formatPageRange } from "./nuytsia.format";

const NuytsiaArticleDetailPage = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { data: article, isLoading, isError } = useNuytsiaArticle(id);

	const journalCoverImage = "/images/nuytsia-cover.jpg";

	if (isLoading) {
		return (
			<div className="container mt-5">
				<div className="row">
					<div className="col-lg-8 order-1 order-lg-2">
						<div className="text-center py-5">
							<p>Loading article…</p>
						</div>
					</div>
					<div className="col-lg-4 order-2 order-lg-1">
						<NuytsiaSidebar
							journalCoverImage={journalCoverImage}
						/>
					</div>
				</div>
			</div>
		);
	}

	if (isError || !article) {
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
						<NuytsiaSidebar
							journalCoverImage={journalCoverImage}
						/>
					</div>
				</div>
			</div>
		);
	}

	const authors = formatAuthors(article.authors);
	const pageRange = formatPageRange(article.page_start, article.page_end);

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Breadcrumb Navigation */}
					<nav aria-label="Breadcrumb" className="mb-4">
						<ol className="breadcrumb">
							<li className="breadcrumb-item">
								<Link
									to="/nuytsia"
									className="text-blue-600 underline"
								>
									<em>Nuytsia</em>
								</Link>
							</li>
							<li className="breadcrumb-item">
								<Link
									to={`/nuytsia/issues/${article.issue_id}`}
									className="text-blue-600 underline"
								>
									Issue
								</Link>
							</li>
						</ol>
					</nav>

					{/* Article Title */}
					<h2 className="display-6">{article.title}</h2>

					{authors && <p className="text-secondary">{authors}</p>}

					{/* Abstract */}
					{article.abstract && (
						<p className="lead">{article.abstract}</p>
					)}

					{/* Action Buttons */}
					<div className="btn-group mb-3 flex flex-wrap gap-2 sm:gap-0">
						{article.pdf_url ? (
							<Button
								asChild
								className="min-h-[44px] touch-manipulation"
							>
								<a
									href={article.pdf_url}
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
					</div>

					{/* Article Metadata */}
					{pageRange && (
						<div className="article_meta space-y-2">
							<div>Pages {pageRange}</div>
						</div>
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

export default NuytsiaArticleDetailPage;
