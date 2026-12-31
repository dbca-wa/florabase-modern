import { useId, useState } from "react";
import { Link } from "react-router";
import { SafeHtml } from "@/shared/components/SafeHtml";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { NuytsiaArticle } from "@/shared/types";
import { cn, mediaUrl } from "@/shared/utils";
import { yearOf } from "../utils/nuytsia.format";
import { ReferenceAuthors, ShortReference } from "./ArticleReference";
const GROUP_ITEM =
	"rounded-none first:rounded-l-fb last:rounded-r-fb -ml-px first:ml-0";
/** One article in a listing: title, reference and Abstract, Details and PDF buttons. */
export const ArticleSummary = ({
	article,
	headingAs: Heading = "h3",
}: {
	article: NuytsiaArticle;
	/** The title's heading element; it looks the same at either level. */
	headingAs?: "h3" | "h4";
}) => {
	const [open, setOpen] = useState(false);
	const abstractId = useId();
	const isCorrigendum = !!article.corrigendum_reference_id;
	const year = yearOf(article.published_date);
	return (
		<>
			{isCorrigendum && (
				<p className="mt-4 mb-1">
					<span className="inline-block rounded-fb bg-fb-secondary px-[0.65em] py-[0.35em] text-[0.75em] leading-none font-bold text-white uppercase">
						Corrigendum
					</span>
				</p>
			)}
			<Heading
				className={cn(
					"mb-6 font-heading text-[1.3333rem] leading-[1.2] font-medium text-fb-dark",
					isCorrigendum ? "mt-0" : "mt-4"
				)}
			>
				<SafeHtml inline html={article.title_html} />
			</Heading>
			<p className="mb-2 p-0">
				<ReferenceAuthors
					authors={article.authors}
					orcids={article.author_orcids}
				/>
				{article.authors.length > 0 && ", "}
				<ShortReference article={article} />
				{year && ` (${year})`}
			</p>
			<div
				className="mb-0 inline-flex align-middle"
				role="group"
				aria-label="Article navigation buttons"
			>
				{article.article_type !== "short-communication" &&
					(article.abstract ? (
						<button
							type="button"
							className={fbButton("light", "md", GROUP_ITEM)}
							aria-expanded={open}
							aria-controls={abstractId}
							onClick={() => setOpen((value) => !value)}
						>
							Abstract
						</button>
					) : (
						<button
							type="button"
							className={fbButton("light", "md", GROUP_ITEM)}
							disabled
							title="Abstract unavailable"
						>
							Abstract
						</button>
					))}
				<Link
					to={`/nuytsia/article/${article.id}`}
					className={fbButton("light", "md", GROUP_ITEM)}
				>
					Details
				</Link>
				{article.pdf_url ? (
					<a
						href={mediaUrl(article.pdf_url)}
						className={fbButton("light", "md", GROUP_ITEM)}
					>
						PDF
					</a>
				) : (
					<button
						type="button"
						className={fbButton("light", "md", GROUP_ITEM)}
						disabled
						title="PDF unavailable"
					>
						PDF
					</button>
				)}
				{article.corrigendum_id && (
					<Link
						to={`/nuytsia/article/${article.corrigendum_id}`}
						className={fbButton("light", "md", GROUP_ITEM)}
					>
						Corrigendum
					</Link>
				)}
				{article.corrigendum_reference_id && (
					<Link
						to={`/nuytsia/article/${article.corrigendum_reference_id}`}
						className={fbButton("light", "md", GROUP_ITEM)}
					>
						Original Article
					</Link>
				)}
			</div>
			{article.abstract && (
				<div id={abstractId} hidden={!open}>
					<div className="rounded-fb border border-[#e9ecef] bg-transparent p-4">
						<SafeHtml inline html={article.abstract} />
					</div>
				</div>
			)}
		</>
	);
};
