import { useId, useState } from "react";
import { Link } from "react-router";
import {
	ArticleSummary,
	formatIssueDate,
	NuytsiaLayout,
	SectionHeading,
	useNuytsiaHome,
	useNuytsiaIssue,
} from "@/features/nuytsia";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
const CARD_TEXT = "mb-4 last:mb-0";
/** The journal's landing page: its description and the current issue's articles. */
const NuytsiaHomePage = () => {
	const [open, setOpen] = useState(false);
	const extrasId = useId();
	const { data: home, isLoading, isError } = useNuytsiaHome();
	const { data: detail } = useNuytsiaIssue(home?.current_issue?.id);
	return (
		<NuytsiaLayout page="index">
			<p className="lead">
				<em>Nuytsia</em> is an open access, peer-reviewed journal that publishes
				original papers on the systematics, taxonomy and nomenclature of
				Australian (particularly Western Australian) plants, algae and fungi,
				especially descriptions of taxa, revisions, identification guides,
				nomenclatural and taxonomic issues, systematic analyses and
				classifications, censuses, and information on invasive species.{" "}
				<button
					type="button"
					className={fbButton("outline-secondary", "sm")}
					aria-expanded={open}
					aria-controls={extrasId}
					onClick={() => setOpen((value) => !value)}
				>
					{open ? "Less" : "More"}
				</button>
			</p>
			<div id={extrasId} hidden={!open}>
				<div className="mb-4 rounded-fb border border-black/[0.176] bg-white p-4">
					<p className={CARD_TEXT}>
						<em>Nuytsia</em> was founded in 1970 and is named after{" "}
						<em>
							<Link to="/browse/profile/2401">Nuytsia floribunda</Link>
						</em>{" "}
						(Christmas Tree; Moodjar; Kaanya Tree), an arborescent root
						hemiparasite endemic to south-west Western Australia that is of
						cultural significance to Noongar Aborigines. One-fifth of all
						published native plant names for Western Australia have been
						formally established in the journal, including over one-quarter of
						the conservation-listed taxa in the State. Refer to the{" "}
						<Link to="/nuytsia/issues">cumulative index</Link> to scientific
						names published in Nuytsia for details, and to the{" "}
						<a href="https://doi.org/10.58828/nuy00989">
							50th anniversary edition
						</a>{" "}
						for a synopsis of the journal’s impact.
					</p>
					<p className={CARD_TEXT}>
						<em>Nuytsia</em> moved to a hybrid print/online publication model in
						2013 and became an online-only publication in 2024. Papers are
						published electronically on Florabase by the Western Australian
						Herbarium and are freely available for download and distribution for{" "}
						<em>bona fide</em> scientific or educational use. The journal is
						also electronically available via the{" "}
						<a href="https://www.biodiversitylibrary.org/bibliography/128759">
							Biodiversity Heritage Library
						</a>{" "}
						and <a href="https://library.dbca.wa.gov.au">DBCA library</a>, and
						is also archived with the National edeposit database. Written
						permission to use and/or re-publish images and botanical
						illustrations must be obtained from the Managing{" "}
						<a href="mailto:nuytsia@dbca.wa.gov.au">Editor</a>. A hard copy of
						each volume is no longer produced, and subscriptions no longer
						taken.
					</p>
					<p className={CARD_TEXT}>
						Opinions expressed by authors in articles published in{" "}
						<em>Nuytsia</em> are their own and do not necessarily represent the
						policies or views of the Department of Biodiversity, Conservation
						and Attractions.
					</p>
					<p className={CARD_TEXT}>
						© Copyright Department of Biodiversity, Conservation and
						Attractions. ISSN 0085-4417 (print: 1970–2023); ISSN 2200-2790
						(online).
					</p>
				</div>
			</div>
			<SectionHeading>
				New to <em>Nuytsia</em>
			</SectionHeading>
			{isLoading && <p>Loading…</p>}
			{(isError || (!isLoading && !home?.current_issue)) && (
				<p>There were no records found for your search.</p>
			)}
			{detail && (
				<>
					<p>Published on {formatIssueDate(detail.issue.published_date)}.</p>
					{detail.articles.map((article) => (
						<ArticleSummary key={article.id} article={article} />
					))}
				</>
			)}
		</NuytsiaLayout>
	);
};
export default NuytsiaHomePage;
