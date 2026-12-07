import type { MouseEvent } from "react";
import { useNavigate } from "react-router";
import { FaRegCircleUp } from "react-icons/fa6";
import { HelpLayout } from "@/features/help";
import { glossary } from "@/features/help/data/glossary";
import { SafeHtml } from "@/shared/components/SafeHtml";
import { cn } from "@/shared/utils";

const LINK =
	"relative -ml-px block border border-fb-border bg-white px-3 py-1.5 leading-6 text-fb-primary no-underline transition-colors duration-150 hover:z-[2] hover:bg-fb-light hover:text-fb-primary-hover focus-visible:z-[3] focus-visible:shadow-[0_0_0_0.25rem_rgba(63,132,229,0.25)] focus-visible:outline-none";

/** The botanical glossary: every term in alphabetical groups, with a letter index. */
const HelpGlossaryPage = () => {
	const navigate = useNavigate();

	// Definitions link to taxon profiles; follow those without a page reload.
	const followInternalLinks = (event: MouseEvent<HTMLElement>) => {
		if (event.button !== 0 || event.metaKey || event.ctrlKey) return;
		const link = (event.target as HTMLElement).closest("a");
		const href = link?.getAttribute("href");
		if (href?.startsWith("/")) {
			event.preventDefault();
			navigate(href);
		}
	};

	return (
		<HelpLayout subtitle="Glossary of Botanical Terms" active="glossary">
			<p>
				Sourced from the following Western Australian Herbarium publications:
				Flora of the Perth Region, Parts I and II (1987), Flora of the Kimberley
				(1992) and The Western Australian Flora - A Descriptive Catalogue
				(2000).
			</p>
			<nav aria-label="Page navigation">
				<ul className="mb-4 flex list-none flex-wrap justify-center pl-0">
					{glossary.map((group, index) => (
						<li key={group.letter} className="mb-1 p-0">
							<a
								href={`#id-${group.letter.toLowerCase()}`}
								className={cn(
									LINK,
									index === 0 && "ml-0 rounded-l-fb",
									index === glossary.length - 1 && "rounded-r-fb"
								)}
							>
								{group.letter}
							</a>
						</li>
					))}
				</ul>
			</nav>
			{glossary.map((group) => (
				<section key={group.letter}>
					<div className="flex items-center justify-between">
						<h2 id={`id-${group.letter.toLowerCase()}`}>{group.letter}</h2>
						<div className="mb-2">
							<a
								href="#top"
								title="Top"
								className="text-fb-secondary-light no-underline hover:text-fb-secondary"
							>
								<FaRegCircleUp
									className="inline-block h-[1.25em] w-auto align-[-0.075em]"
									aria-hidden
								/>
								<span className="sr-only">Back to top</span>
							</a>
						</div>
					</div>
					<dl onClick={followInternalLinks}>
						{group.terms.map((term) => (
							<div key={term.id}>
								<dt>
									<a id={term.id} /> {term.term}
								</dt>
								<SafeHtml as="dd" html={term.html} />
							</div>
						))}
					</dl>
				</section>
			))}
		</HelpLayout>
	);
};

export default HelpGlossaryPage;
