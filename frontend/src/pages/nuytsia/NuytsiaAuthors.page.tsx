import { Link } from "react-router";
import { NuytsiaHeading, NuytsiaLayout } from "@/features/nuytsia";
/** Guidance for authors submitting to the journal. */
const NuytsiaAuthorsPage = () => (
	<NuytsiaLayout page="authors">
		<NuytsiaHeading>Information for Authors</NuytsiaHeading>
		<p>
			<em>Nuytsia</em> is a peer-reviewed journal that publishes original papers
			and short communications on the systematics, taxonomy and nomenclature of
			Australian (particularly Western Australian) plants, algae and fungi.
			Descriptions of taxa, revisions, identification guides, nomenclatural and
			taxonomic issues, systematic analyses and classifications, censuses, and
			information on invasive species are all considered. Special issues with
			collected papers on a selected topic within the scope of the journal are
			occasionally published. Book reviews are not accepted.
		</p>
		<p>
			<em>Nuytsia</em> is an <strong>open access</strong> journal in which
			papers are made freely available. There are{" "}
			<strong>no page charges</strong>.
		</p>
		<p>
			When preparing a manuscript please consult our{" "}
			<strong>
				<a href="/nuytsia/documents/information-for-authors.docx">
					Information for Authors
				</a>
			</strong>{" "}
			for detailed formatting guidance.{" "}
			<strong>
				Manuscripts must be prepared using the{" "}
				<a href="/nuytsia/documents/article-template.docx">
					<em>Nuytsia</em> styles template
				</a>
			</strong>{" "}
			or{" "}
			<strong>
				<a href="/nuytsia/documents/short-communication-template.docx">
					short communication template
				</a>
			</strong>{" "}
			and submitted electronically to the{" "}
			<a href="mailto:nuytsia@dbca.wa.gov.au">Managing Editor</a> with a
			completed and signed{" "}
			<a href="/nuytsia/documents/submission-form.docx">submission form</a>.
			Please refer to our{" "}
			<a href="/nuytsia/documents/ethical-authorship-guidelines.docx">
				Ethical Authorship Guidelines
			</a>{" "}
			for further information. Note that short communications are usually
			concise (one to six pages in length) and as such are particularly useful
			for publishing one or two new taxa, typifications, updates or corrections
			to Flora treatments or revisions, and new records of native or weed
			species for Western Australia.
		</p>
		<p>
			<strong>
				Figures must be provided in a format suitable for emailing out to review
			</strong>{" "}
			(i.e. at a suitable resolution and either embedded at the end of the Word
			file, or provided as a single PDF file).
		</p>
		<p>
			Authors are also required to offer the names of two potential reviewers
			and provide their email addresses. In the spirit of reciprocity,
			submitting authors will be approached to review papers for{" "}
			<em>Nuytsia</em>.
		</p>
		<p>
			Submitted papers should not be under consideration for publication
			elsewhere. All papers are subject to peer review and the{" "}
			<Link to="/nuytsia/contact">Editorial Committee</Link> reserves the right
			to reject papers.
		</p>
	</NuytsiaLayout>
);
export default NuytsiaAuthorsPage;
