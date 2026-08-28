import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import type { NuytsiaArticle } from "@/shared/types";
import { formatAuthors, formatPageRange } from "../nuytsia.format";

interface ArticleSummaryProps {
	article: NuytsiaArticle;
}

/** A single article entry with an expandable abstract and quick actions. */
export const ArticleSummary = ({ article }: ArticleSummaryProps) => {
	const navigate = useNavigate();
	const [showAbstract, setShowAbstract] = useState(false);

	const authors = formatAuthors(article.authors);
	const pageRange = formatPageRange(article.page_start, article.page_end);
	const hasAbstract = !!article.abstract;
	const hasPdf = !!article.pdf_url;

	return (
		<div className="mb-4">
			<h3 className="h4 mt-3">{article.title}</h3>

			{authors && <p className="mb-2 p-0">{authors}</p>}

			{pageRange && (
				<p className="text-muted small mb-2">Pages {pageRange}</p>
			)}

			<div
				className="btn-group mb-0 flex flex-wrap gap-1 sm:gap-0"
				role="group"
				aria-label="Article navigation buttons"
			>
				<Button
					variant="outline"
					size="sm"
					className="min-h-[44px] touch-manipulation"
					onClick={() => setShowAbstract(!showAbstract)}
					disabled={!hasAbstract}
					title={!hasAbstract ? "Abstract unavailable" : undefined}
				>
					Abstract
				</Button>

				<Button
					variant="outline"
					size="sm"
					className="min-h-[44px] touch-manipulation"
					onClick={() => navigate(`/nuytsia/article/${article.id}`)}
				>
					Details
				</Button>

				{hasPdf ? (
					<Button
						variant="outline"
						size="sm"
						asChild
						className="min-h-[44px] touch-manipulation"
					>
						<a
							href={article.pdf_url ?? undefined}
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
			</div>

			{hasAbstract && showAbstract && (
				<Card className="mt-3 bg-transparent border-light">
					<CardContent className="p-4">
						<p className="mb-0">{article.abstract}</p>
					</CardContent>
				</Card>
			)}
		</div>
	);
};
