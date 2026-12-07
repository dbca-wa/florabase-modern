import { Link } from "react-router";
import { HelpLayout } from "@/features/help";
import {
	FbCard,
	FbCardBody,
	FbCardHeader,
} from "@/shared/components/layout/FbCard";

const HelpDocsPage = () => (
	<HelpLayout subtitle="Publication Guidelines and Tutorials" active="docs">
		<p className="lead">
			Florabase is built from the work of many contributors. This area contains
			resources for authors and contributors.
		</p>
		<h2>Key User Guides</h2>
		<ul className="list-disc pl-5">
			<li>
				<a href="/help/keys/wagenera_guide.pdf">
					Western Australian Genera and Families of Flowering Plants (WAGenera)
					Key User Guide
				</a>
			</li>
		</ul>
		<h2>Software Tutorials</h2>
		<ul className="list-disc pl-5">
			<li>
				<a href="/help/keys/intkey_tutorial.pdf">DELTA Intkey Tutorial</a>
			</li>
		</ul>
		<FbCard className="mb-4">
			<FbCardHeader>Note</FbCardHeader>
			<FbCardBody>
				<p className="last:mb-0">
					Hints on getting started with the Interactive Key software can be
					found on the{" "}
					<strong>
						<Link to="/help/keys/">Interactive Keys Help</Link>
					</strong>{" "}
					page.
				</p>
			</FbCardBody>
		</FbCard>
		<h2>Document Submission Guidelines</h2>
		<ul className="list-disc pl-5">
			<li>
				<a href="/help/docs/author-guide-taxon-descriptions.pdf">
					Author guidelines for submission of scientific taxon descriptions to
					Florabase
				</a>
			</li>
			<li>
				Publication guidelines also exist for submitting articles to our journal
				of systematic botany,{" "}
				<em>
					<strong>Nuytsia</strong>
				</em>
				, see the{" "}
				<Link to="/nuytsia/">
					<em>Nuytsia</em> journal home page
				</Link>{" "}
				for more information.
			</li>
		</ul>
	</HelpLayout>
);

export default HelpDocsPage;
