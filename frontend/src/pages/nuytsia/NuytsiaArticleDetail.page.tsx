import { Link, useParams } from "react-router";
import {
	DisplayHeading,
	formatIssueDate,
	issueBreadcrumbTitle,
	NuytsiaBreadcrumb,
	NuytsiaLayout,
	ReferenceAuthors,
	ShortReference,
	useNuytsiaArticle,
} from "@/features/nuytsia";
import { SafeHtml } from "@/shared/components/SafeHtml";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { mediaUrl } from "@/shared/utils";
const GROUP_ITEM =
	"rounded-none first:rounded-l-fb last:rounded-r-fb -ml-px first:ml-0";
/** One article: its abstract, PDF and Biodiversity Heritage Library links, and publication details. */
const NuytsiaArticleDetailPage = () => {
	const { id } = useParams();
	const { data: detail, isLoading } = useNuytsiaArticle(id);
	return (
		<NuytsiaLayout page="issues">
			{isLoading && <p>Loading…</p>}
			{!isLoading && !detail && (
				<p>The requested article could not be found.</p>
			)}
			{detail && (
				<>
					<NuytsiaBreadcrumb
						crumbs={[
							{ label: <em>Nuytsia</em>, to: "/nuytsia" },
							{
								label: `Volume ${detail.volume.number}`,
								to: `/nuytsia/volumes/${detail.volume.id}`,
							},
							{
								label: issueBreadcrumbTitle(detail.issue),
								to: `/nuytsia/issues/${detail.issue.id}`,
							},
						]}
					/>
					{detail.article.corrigendum_reference_id && (
						<p className="mt-8 mb-0">
							<span className="inline-block rounded-fb bg-fb-secondary px-[0.65em] py-[0.35em] text-[0.75em] leading-none font-bold text-white uppercase">
								Corrigendum
							</span>
						</p>
					)}
					<DisplayHeading
						className={
							detail.article.corrigendum_reference_id ? "mt-0" : undefined
						}
					>
						<SafeHtml inline html={detail.article.title_html} />
						<br />
						<small className="inline-block text-[0.666667em] leading-[1.3333] text-fb-secondary">
							<ReferenceAuthors
								authors={detail.article.authors}
								orcids={detail.article.author_orcids}
							/>
						</small>
					</DisplayHeading>
					{detail.article.abstract && (
						<SafeHtml
							as="p"
							inline
							className="lead"
							html={detail.article.abstract}
						/>
					)}
					<div className="mb-4 inline-flex align-middle">
						{detail.article.pdf_url ? (
							<a
								href={mediaUrl(detail.article.pdf_url)}
								className={fbButton("primary", "md", GROUP_ITEM)}
							>
								PDF
							</a>
						) : (
							<button
								type="button"
								className={fbButton("primary", "md", GROUP_ITEM)}
								disabled
								title="PDF unavailable"
							>
								PDF
							</button>
						)}
						{detail.article.bhl_url ? (
							<a
								href={detail.article.bhl_url}
								className={fbButton("secondary", "md", GROUP_ITEM)}
							>
								<abbr title="Biodiversity Heritage Library">BHL</abbr> Article
							</a>
						) : (
							<button
								type="button"
								className={fbButton("secondary", "md", GROUP_ITEM)}
								disabled
								title="BHL link unavailable"
							>
								Article in BHL
							</button>
						)}
						{detail.article.corrigendum_reference_id && (
							<Link
								to={`/nuytsia/article/${detail.article.corrigendum_reference_id}`}
								className={fbButton("secondary", "md", GROUP_ITEM)}
							>
								Original Article
							</Link>
						)}
						{detail.article.corrigendum_id && (
							<Link
								to={`/nuytsia/article/${detail.article.corrigendum_id}`}
								className={fbButton("secondary", "md", GROUP_ITEM)}
								title="View the corrigendum article"
							>
								Corrigendum
							</Link>
						)}
					</div>
					<div>
						<ShortReference article={detail.article} />
					</div>
					<div>Permalink: {detail.article.doi}</div>
					{detail.article.received_date && (
						<div>
							Submitted: {formatIssueDate(detail.article.received_date)}
						</div>
					)}
					{detail.article.accepted_date && (
						<div>Accepted: {formatIssueDate(detail.article.accepted_date)}</div>
					)}
					{detail.article.published_date && (
						<div>
							Published: {formatIssueDate(detail.article.published_date)}
						</div>
					)}
				</>
			)}
		</NuytsiaLayout>
	);
};
export default NuytsiaArticleDetailPage;
