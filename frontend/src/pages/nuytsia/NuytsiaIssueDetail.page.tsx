import { useParams } from "react-router";
import {
	ArticleSummary,
	DisplayHeading,
	formatIssueDate,
	issueBreadcrumbTitle,
	issueTitle,
	NuytsiaBreadcrumb,
	NuytsiaLayout,
	useNuytsiaIssue,
} from "@/features/nuytsia";
/** One issue: its date, permalink and articles. */
const NuytsiaIssueDetailPage = () => {
	const { id } = useParams();
	const { data: detail, isLoading } = useNuytsiaIssue(id);
	return (
		<NuytsiaLayout page="issues">
			{isLoading && <p>Loading…</p>}
			{!isLoading && !detail && <p>The requested issue could not be found.</p>}
			{detail && (
				<>
					<NuytsiaBreadcrumb
						crumbs={[
							{ label: <em>Nuytsia</em>, to: "/nuytsia" },
							{ label: "All Issues", to: "/nuytsia/issues" },
							{
								label: `Volume ${detail.volume.number}`,
								to: `/nuytsia/volumes/${detail.volume.id}`,
							},
							{ label: issueBreadcrumbTitle(detail.issue) },
						]}
					/>
					<DisplayHeading>{issueTitle(detail.issue)}</DisplayHeading>
					<h3 className="mt-0 mb-1 font-heading text-xl leading-[1.2] font-medium text-fb-secondary">
						Issue Date: {formatIssueDate(detail.issue.published_date)}
					</h3>
					<div className="mb-8 text-sm text-black/50">
						Permalink: {detail.issue.doi}
					</div>
					{detail.articles.map((article) => (
						<ArticleSummary key={article.id} article={article} />
					))}
				</>
			)}
		</NuytsiaLayout>
	);
};
export default NuytsiaIssueDetailPage;
