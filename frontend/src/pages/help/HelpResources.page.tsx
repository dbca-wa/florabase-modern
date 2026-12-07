import { HelpLayout } from "@/features/help";
import { FbCard, FbCardBody } from "@/shared/components/layout/FbCard";

const HelpResourcesPage = () => (
	<HelpLayout subtitle="Resources" active="resources">
		<h2 id="downloads">Downloads</h2>
		<div className="-mx-3 mb-12 flex flex-wrap">
			<div className="w-full px-3">
				<FbCard>
					<FbCardBody>
						<h5 id="dictionary" className="mb-2">
							Scientific Plant Names Dictionary
						</h5>
						<p className="last:mb-0">
							A Microsoft Word-compatible dictionary of the taxonomic names of
							Western Australian plants, fungi, algae and protists compiled by
							Margaret Langley, a botanist with our ecosystem science group.
						</p>
						<h6>Installation</h6>
						<ul className="list-disc pl-5">
							<li>Download the Scientific Plant Names Dictionary, below.</li>
							<li>
								See the “Add a third-party custom dictionary” or “Add an
								existing custom dictionary” item on{" "}
								<a href="https://support.office.com/en-us/article/add-or-edit-words-in-a-spell-check-dictionary-56e5c373-29f8-4d11-baf6-87151725c0dc">
									this Microsoft Word support article
								</a>{" "}
								to help you install the dictionary if you run into trouble.
							</li>
							<li>
								For other word processors, consult the relevant documentation
								for how to install and use Microsoft Word custom dictionaries.
							</li>
							<li>
								This version of the dictionary is encoded in UTF-16 for easiest
								use with the latest versions of Word. You may need to convert
								the file to UTF-8 to make it work on old versions of Word or
								other word processors.
							</li>
						</ul>
						<a
							href="/help/resources/dictionary/wacensus2022.dic"
							download
							className="[&+&]:ml-4"
						>
							Download the dictionary
						</a>
					</FbCardBody>
				</FbCard>
			</div>
		</div>
		<h2 id="links">Links</h2>
		<div className="-mx-3 mb-12 flex flex-wrap">
			<div className="w-full px-3 md:w-1/2">
				<FbCard className="mb-4">
					<FbCardBody>
						<h4 className="mb-2">The Australasian Virtual Herbarium</h4>
						<h5 className="-mt-1 mb-4 text-fb-muted">AVH</h5>
						<p className="last:mb-0">
							The Australasian Virtual Herbarium provides access to the eight
							million records of collecting data from Australian and New Zealand
							herbaria in one place.
						</p>
						<a
							href="https://avh.chah.org.au/"
							target="_blank"
							rel="noreferrer"
							className="[&+&]:ml-4"
						>
							Visit AVH
						</a>
					</FbCardBody>
				</FbCard>
			</div>
			<div className="w-full px-3 md:w-1/2">
				<FbCard className="mb-4">
					<FbCardBody>
						<h4 className="mb-2">WorldWideWattle</h4>
						<p className="last:mb-0">
							Bruce Maslin’s <i>Acacia</i>-focussed site, detailing the
							nomenclature of both <i>Acacia</i> sens. lat. and <i>Acacia</i>{" "}
							sens. strict.
						</p>
						<a
							href="http://worldwidewattle.com"
							target="_blank"
							rel="noreferrer"
							className="[&+&]:ml-4"
						>
							Visit WorldWideWattle
						</a>
					</FbCardBody>
				</FbCard>
			</div>
			<div className="w-full px-3 md:w-1/2">
				<FbCard>
					<FbCardBody>
						<h4 className="mb-2">
							Department of Biodiversity, Conservation and Attractions Library
						</h4>
						<p className="last:mb-0">
							The Department’s biodiversity-focussed library.
						</p>
						<a
							href="https://library.dbca.wa.gov.au/"
							target="_blank"
							rel="noreferrer"
							className="[&+&]:ml-4"
						>
							Visit the Library
						</a>
					</FbCardBody>
				</FbCard>
			</div>
		</div>
	</HelpLayout>
);

export default HelpResourcesPage;
