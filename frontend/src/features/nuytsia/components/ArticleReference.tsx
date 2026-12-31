import { Fragment } from "react";
import { FaOrcid } from "react-icons/fa6";
import type { NuytsiaArticle } from "@/shared/types";
import {
	displayPart,
	pageRange,
	referenceAuthors,
} from "../utils/nuytsia.format";
/** The article's authors as a reference prints them: surnames in capitals, joined with "AND". */
export const ReferenceAuthors = ({
	authors,
	orcids = [],
}: {
	authors: string[];
	/** ORCID iD URLs in the same order as `authors`. */
	orcids?: (string | null)[];
}) => {
	const names = referenceAuthors(authors);
	return (
		<>
			{names.map((name, index) => (
				<Fragment key={`${name}-${index}`}>
					<span className="whitespace-nowrap">
						{name}
						{orcids[index] && (
							<sup>
								<a
									href={orcids[index] ?? undefined}
									aria-label={`ORCID iD for ${authors[index]}`}
								>
									<FaOrcid aria-hidden="true" className="inline" />
								</a>
							</sup>
						)}
					</span>
					{index < names.length - 2 && ", "}
					{index === names.length - 2 && " AND "}
				</Fragment>
			))}
		</>
	);
};
/** The journal, volume, part and pages of an article, such as "Nuytsia 1 (4): 370–374". */
export const ShortReference = ({ article }: { article: NuytsiaArticle }) => {
	const part = displayPart(article.part);
	const pages = pageRange(article.page_start, article.page_end);
	return (
		<>
			<em>Nuytsia</em> <span className="underline">{article.volume}</span>
			{part && ` (${part})`}
			{pages && `: ${pages}`}
		</>
	);
};
