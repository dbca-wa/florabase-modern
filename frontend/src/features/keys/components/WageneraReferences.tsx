import { FaBookmark } from "react-icons/fa6";
import { SafeHtml } from "@/shared/components/SafeHtml";
import {
	WAGENERA_REFERENCES,
	WAGENERA_SUBJECTS,
} from "../content/wagenera-references";
import { Card, CardBody, CardHeader } from "./KeyCard";

const anchor = (letter: string) => `id-${letter.toLowerCase()}`;

const LetterNav = () => (
	<nav aria-label="Page navigation">
		<ul className="mb-4 flex list-none flex-wrap pl-0">
			{WAGENERA_REFERENCES.map((group, index) => (
				<li key={group.letter} className="mb-1">
					<a
						href={`#${anchor(group.letter)}`}
						className={`relative -ml-px block border border-fb-border bg-white px-3 py-1.5 leading-6 text-fb-primary no-underline hover:z-[2] hover:bg-fb-light hover:text-fb-primary-hover ${
							index === 0 ? "ml-0 rounded-l-fb" : ""
						} ${index === WAGENERA_REFERENCES.length - 1 ? "rounded-r-fb" : ""}`}
					>
						{group.letter}
					</a>
				</li>
			))}
		</ul>
	</nav>
);

/** The literature behind the WAGenera key, by first author, with subject tags. */
export const WageneraReferences = () => (
	<>
		<LetterNav />
		{WAGENERA_REFERENCES.map((group) => (
			<section key={group.letter} aria-labelledby={anchor(group.letter)}>
				<h2
					id={anchor(group.letter)}
					className="mt-8 mb-6 font-heading text-[calc(1.325rem+0.9vw)] leading-[1.2] font-medium xl:text-[2rem]"
				>
					{group.letter}{" "}
					<a href="#top" title="top" className="text-fb-primary">
						<span className="sr-only">Back to top</span>
					</a>
				</h2>
				<ul className="mb-4 ml-6 list-none pl-0">
					{group.items.map((item, index) => (
						<li key={index} className="relative">
							<span className="absolute top-1 -left-8 w-8 text-center text-[#ced4da]">
								<FaBookmark
									className="inline-block h-4 w-auto align-top"
									aria-hidden
								/>
							</span>
							<SafeHtml html={item.html} inline />
							{item.tags.map((tag) => (
								<strong key={tag} className="pl-1">
									{" "}
									|{tag}
								</strong>
							))}
						</li>
					))}
				</ul>
			</section>
		))}
	</>
);

/** The sidebar explaining the subject tags on each reference. */
export const WageneraReferenceNotes = () => (
	<div className="mt-12 w-full shrink-0 px-3 lg:mt-0 lg:w-1/4">
		<Card className="mb-12">
			<CardHeader as="div">Notes</CardHeader>
			<CardBody>
				<p>
					The references are annotated with 'subject areas', mainly to aid
					searching via computer editors or browser search tools, but assignment
					of many of the articles is somewhat arbitrary and some appear under
					more than one heading. Many of the works listed are largely or partly
					compilations, which themselves list primary data sources: the latter
					are listed here only when they have been utilized directly.
				</p>
			</CardBody>
			<table className="mb-4 w-full border-collapse align-top text-black">
				<tbody>
					{WAGENERA_SUBJECTS.map((subject) => (
						<tr key={subject.code}>
							<th scope="row" className="bg-white p-2 text-left align-top">
								|{subject.code}
							</th>
							<td className="bg-white p-2">{subject.label}</td>
						</tr>
					))}
				</tbody>
			</table>
		</Card>
	</div>
);
