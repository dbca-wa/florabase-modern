import { useParams, useNavigate, Link } from "react-router";
import { Button } from "@/shared/components/ui/button";
import { useNuytsiaIssue } from "@/features/nuytsia";
import { NuytsiaSidebar } from "./components/NuytsiaSidebar";
import { ArticleSummary } from "./components/ArticleSummary";
import { formatPublishedDate } from "./nuytsia.format";

const NuytsiaIssueDetailPage = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { data, isLoading, isError } = useNuytsiaIssue(id);

	const journalCoverImage = "/images/nuytsia-cover.jpg";
	const issue = data?.issue ?? null;
	const articles = data?.articles ?? [];

	if (isLoading) {
		return (
			<div className="container mt-5">
				<div className="row">
					<div className="col-auto col-lg-8 order-1 order-lg-2">
						<div className="text-center py-5">
							<p>Loading issue…</p>
						</div>
					</div>
					<div className="col col-lg-4 order-2 order-lg-1">
						<NuytsiaSidebar
							journalCoverImage={journalCoverImage}
						/>
					</div>
				</div>
			</div>
		);
	}

	if (isError || !issue) {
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
						<NuytsiaSidebar
							journalCoverImage={journalCoverImage}
						/>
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
								<Link
									to="/nuytsia"
									className="text-blue-600 underline"
								>
									<em>Nuytsia</em>
								</Link>
							</li>
							<li className="breadcrumb-item">
								<Link
									to="/nuytsia/issues"
									className="text-blue-600 underline"
								>
									All Issues
								</Link>
							</li>
							<li className="breadcrumb-item text-gray-600">
								Number {issue.number}
							</li>
						</ol>
					</nav>

					{/* Issue Title and Metadata */}
					<h2 className="display-6 mb-1">Number {issue.number}</h2>
					{issue.published_date && (
						<h3 className="h5 text-secondary mt-0 mb-4">
							Issue Date:{" "}
							{formatPublishedDate(issue.published_date)}
						</h3>
					)}

					{/* Articles List */}
					<div className="space-y-6">
						{articles.length > 0 ? (
							articles.map((article) => (
								<ArticleSummary
									key={article.id}
									article={article}
								/>
							))
						) : (
							<p>This issue has no articles listed.</p>
						)}
					</div>
				</main>

				{/* Sidebar */}
				<div className="col col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar journalCoverImage={journalCoverImage} />
				</div>
			</div>
		</div>
	);
};

export default NuytsiaIssueDetailPage;
