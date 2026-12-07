import { Link } from "react-router";
import { HelpLayout } from "@/features/help";

const HelpCopyrightPage = () => (
	<HelpLayout subtitle="Copyright and Conditions of Use" active="copyright">
		<ul className="mb-4 flex list-none flex-wrap pl-0">
			{[
				["copyright", "Copyright"],
				["linking", "Linking"],
				["disclaimer", "Disclaimer"],
			].map(([id, label]) => (
				<li key={id} className="p-0">
					<a href={`#${id}`} className="block px-4 py-2 no-underline">
						{label}
					</a>
				</li>
			))}
		</ul>
		<h2 id="copyright" className="mt-6">
			Copyright
		</h2>
		<p>
			Publication or other use of information from Florabase is unauthorised
			unless that use conforms to the policy set out below.
		</p>
		<h3>“Fair use” guidelines for the reproduction of Florabase information</h3>
		<p>
			If your project or interest in re-using Florabase information conforms to
			the following “fair use” guidelines you do <strong>not</strong> need to
			ask our permission.
		</p>
		<ul className="list-disc pl-5">
			<li>
				It has a demonstrable benefit to conservation of the Western Australian
				biota;
			</li>
			<li>
				The information will be used in a non-profit manner, e.g. a
				report/assignment/thesis/software for an educational institution, or
				similar materials within Government;
			</li>
			<li>
				For <strong>descriptive text</strong> up to ten species fact pages of
				text, and for <strong>images</strong> (including photographs and maps)
				up to three images, will be used in the whole project;
			</li>
			<li>
				The information will be used in a commercial setting{" "}
				<strong>but</strong> it does not form a substantial part of the final
				document, i.e. it is for a minor illustrative purpose;
			</li>
			<li>The images will be used as-is — cropping is not permitted;</li>
			<li>
				The information will not be used in a web site. Direct use in external
				web sites is not permitted. See{" "}
				<Link to="/help/copyright#linking">our policy on linking</Link> for more
				information;
			</li>
			<li>
				A complete citation of Florabase (as noted in the footer of every page)
				should appear in your materials;
			</li>
			<li>
				<p>
					The contributor of each map, photograph and textual item should be
					acknowledged, the following examples set out the preferred wording.
					The acknowledgement should appear underneath the item:
				</p>
				<h4 className="text-[1.25rem]">For photographs</h4>
				<p>
					<q>
						Photography by C. Hortin &amp; J. Hooper. Image used with the
						permission of the Western Australian Herbarium, Department of
						Biodiversity, Conservation and Attractions
						(https://florabase.dbca.wa.gov.au/help/copyright). Accessed on 1 January 2027.
					</q>
				</p>
				<h4 className="text-[1.25rem]">For maps</h4>
				<p>
					<q>
						Image used with the permission of the Western Australian Herbarium,
						Department of Biodiversity, Conservation and Attractions
						(https://florabase.dbca.wa.gov.au/help/copyright). Accessed on 1 January 2027.
					</q>
				</p>
				<h4 className="text-[1.25rem]">For descriptive text</h4>
				<p>
					<q>
						Descriptions by the Western Australian Herbarium, Department of
						Biodiversity, Conservation and Attractions. Text used with
						permission (https://florabase.dbca.wa.gov.au/help/copyright). Accessed on 1
						January 2027.
					</q>
				</p>
				<p>
					The current date is included so that users of your information can see
					when it was printed, and return to Florabase for the most up-to-date
					information. Reload this page if the current date is not shown.
				</p>
			</li>
		</ul>
		<h3>Guidelines for other uses of Florabase information</h3>
		<p>
			When a project does not fit the “fair use” guidelines (above), written
			permission must be obtained from the Western Australian Herbarium,
			Department of Biodiversity, Conservation and Attractions. Written
			permission should contain the following information. The request should be
			received (and acknowledged by Herbarium staff) a month before the
			project’s deadline:
		</p>
		<ul className="list-disc pl-5">
			<li>
				A request is made in writing stating the following information:
				<ul className="list-disc pl-5">
					<li>Contact details for the project officer;</li>
					<li>The project’s title and goals;</li>
					<li>The project’s deadline;</li>
					<li>
						The size, format and type of presentation for the project, for
						example: A4 printed posters;
					</li>
					<li>The type of information being requested;</li>
					<li>A list of species for which information is requested.</li>
				</ul>
			</li>
			<li>
				Postal address:
				<br />
				<address>
					<strong>Western Australian Herbarium</strong>,<br /> Locked Bag 104,
					<br /> Bentley Delivery Centre, WA 6983
					<br /> Australia
				</address>
			</li>
			<li>
				Email can be sent using our{" "}
				<Link to="/help/mail?id=copyright">copyright permission form</Link>.
			</li>
		</ul>
		<p>
			<strong>Note:</strong> We do not provide access to high resolution source
			images as most of those in our collection were donated on the proviso that
			they only be used in Florabase. To avoid complications associated with
			this and to enable requests to be processed relatively quickly, we provide
			contact details for those photographers whose details we have on file and
			that have taken a photo of the requested species. It is then up to the
			project officer to make arrangements with the photographer for access to
			the image and any payment that may be requested.
		</p>
		<h2 id="linking" className="mt-6">
			Linking
		</h2>
		<p>
			Links between web sites are the major determining factor for how visible a
			site is to the general public. We seek to enhance our interaction with
			other sites wherever possible so that both Florabase and external sites
			benefit from the visibility generated in search engines.
		</p>
		<ul className="list-disc pl-5">
			<li>
				Links to Florabase from external sites are welcomed, including pages
				representing the result of small- to medium-sized searches. These should
				be constructed using the &lt;a&gt; tag;
			</li>
			<li>
				It is <strong>not</strong> considered appropriate to:
				<ul className="list-disc pl-5">
					<li>
						Link directly to a photograph or map file by determining its URL and
						using it to embed the asset in an external site;
					</li>
					<li>
						Copy photograph or map files from the Florabase server with the aim
						of serving those assets from an external site;
					</li>
					<li>Embed a portion of Florabase in a HTML frame.</li>
				</ul>
			</li>
		</ul>
		<h2 id="misuse">Misuse</h2>
		<p>
			It is against the terms of use of this site to send specially-constructed
			requests to attempt to gain control of the server. Use of the site is
			logged and server logs will be handed to authorities if requested.
		</p>
		<h2 id="disclaimer" className="mt-6">
			Disclaimer
		</h2>
		<p>
			The data presented in Florabase is generally the most current and
			authoritative scientific information available on the taxonomy of the West
			Australian flora. The Western Australian Herbarium, updates name and
			specimen records daily, while images and descriptive text are maintained
			and updated regularly.
		</p>
		<p>
			While we aim to ensure that the information in our databases is validated
			on entry, maintained, updated and corrected, errors can still occur, so
			please read the Disclaimer of Liability below. Additionally, the absence
			of a record should not be taken to mean flora is necessarily absent from
			an area.
		</p>
		<p>
			The most common significant errors will be the mis-identification of
			specimens and incorrect geocodes, and together with missing data will be
			most apparent when inspecting the distribution maps generated from our
			specimen database.
		</p>
		<p>
			Other inconsistencies may occur due to the process of taxonomic change and
			may be apparent particularly in the descriptive information for recently
			re-circumscribed taxa. However, core descriptive data for every taxon is
			maintained, and we believe our current systems are a major improvement on
			the static nature of books.
		</p>
		<p>
			We encourage Florabase users to notify us of errors they have found, or
			contribute vouchered specimens where gaps in our documentation of species
			distributions are obvious to them.
		</p>
		<p>
			There is a link to a correction form on each search results page. Please
			send us any comments about the information presented via these correction
			forms.
		</p>
		<p>
			The Convention on Biological Diversity noted the need to make biodiversity
			data available despite the presence of imperfections, rather than holding
			back information until more polished products were completed. We support
			this view and therefore make these datasets available in their present
			form as a reference service for users.
		</p>
		<p>
			DISCLAIMER OF LIABILITY: No guarantees or warranty, expressed or implied,
			including warranties of merchantability and fitness for a particular
			purpose, are made as to the currency, accuracy, quality, completeness,
			availability or usefulness of data, information, apparatus, product, or
			process disclosed, provided through this service, and no responsibility or
			legal liability is assumed for any damages or inconvenience arising from
			its use.
		</p>
	</HelpLayout>
);

export default HelpCopyrightPage;
