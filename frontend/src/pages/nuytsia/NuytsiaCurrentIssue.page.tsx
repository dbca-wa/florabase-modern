import {
	useNuytsiaCurrentIssue,
	useNuytsiaIssue,
} from "@/features/nuytsia";
import { NuytsiaSidebar } from "./components/NuytsiaSidebar";
import { ArticleSummary } from "./components/ArticleSummary";
import { formatPublishedDate } from "./nuytsia.format";

const NuytsiaCurrentIssuePage = () => {
	const {
		data: currentIssue,
		isLoading: isLoadingIssue,
		isError: isIssueError,
	} = useNuytsiaCurrentIssue();

	const {
		data: detail,
		isLoading: isLoadingDetail,
		isError: isDetailError,
	} = useNuytsiaIssue(currentIssue?.id);

	const isLoading = isLoadingIssue || (!!currentIssue && isLoadingDetail);
	const isError = isIssueError || isDetailError;
	const articles = detail?.articles ?? [];
	const journalCoverImage = "/images/nuytsia-cover-34.jpg";

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Page Title */}
					<h2 className="display-6 mb-4">
						Current Issue
						{currentIssue && (
							<>
								<br />
								<small>Number {currentIssue.number}</small>
							</>
						)}
					</h2>

					{isLoading && <p>Loading the current issue…</p>}

					{isError && (
						<p>The current issue could not be loaded right now.</p>
					)}

					{!isLoading && !isError && !currentIssue && (
						<p>There were no records found for your search.</p>
					)}

					{!isLoading && !isError && currentIssue && (
						<div>
							{currentIssue.published_date && (
								<p className="mb-4">
									Published on{" "}
									{formatPublishedDate(
										currentIssue.published_date
									)}
									.
								</p>
							)}
							{articles.length > 0 ? (
								articles.map((article) => (
									<ArticleSummary
										key={article.id}
										article={article}
									/>
								))
							) : (
								<p>
									There were no records found for your search.
								</p>
							)}
						</div>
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

export default NuytsiaCurrentIssuePage;
