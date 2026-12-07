import { Link } from "react-router";
import { HelpLayout } from "@/features/help";

const HelpSearchesPage = () => (
	<HelpLayout subtitle="Searching Florabase" active="search">
		<h2>Search Names</h2>
		<p>
			At the top of each page is a search field that provides you with a quick
			way to find a taxon by its name. With this field you can search by any
			epithet of the name you&apos;re interested in, along with the author,
			editor, vernacular name and species code fields. Additionally, you may
			search by the taxon&apos;s unique identifier. Any taxon name that matches
			the words you provide will be returned and you may use the asterisk (*) or
			percent (%) characters to avoid having to type long name parts.
		</p>
		<h2>Advanced Search</h2>
		<p>
			For more specific searches where you can specify your query exactly,{" "}
			<Link to="/search/advanced">use Advanced Search </Link>. The search
			criteria are described below.
		</p>
		<h3>Drop down boxes</h3>
		<p>Make your query choice from the available selection.</p>
		<h3>Textual query</h3>
		<p>
			Any single word in a long text field, e.g. the Soil Type field, can be a
			query term without pattern matching being required, e.g. typing{" "}
			<kbd>red</kbd> in this field would retrieve records containing{" "}
			<em>red clay</em>, or <em>red sand</em>.
		</p>
		<p>
			Entering more than one word, e.g. <kbd>red loam</kbd> will retrieve all
			records containing these terms; e.g. <em>shallow loam over red clay</em>
		</p>
		<h3>Mixed queries</h3>
		<p>
			These are allowed e.g., to query for all taxa growing around granite
			outcrops, type <kbd>granite</kbd> in the Soil Type field and select{" "}
			<kbd>outcrops</kbd> from habitat drop down box.
		</p>
		<h3>Case</h3>
		<p>
			The text is case insensitive, e.g. typing <kbd>proteaceae</kbd> or{" "}
			<kbd>PrOtEaCeAe</kbd> in the Family field will both return any records
			with <kbd>Proteaceae</kbd> in the Family field of our database.
		</p>
		<h3>Parentheses</h3>
		<p>
			Parentheses are not able to be used in formulating queries and are ignored
			when formulating search criteria.
		</p>
		<h3>Multiple words</h3>
		<p>
			To find a contiguous string of words for which you want, enter the words
			with spaces. For example, enter <kbd>red loam</kbd> to retrieve all
			records containing the contiguous terms; e.g.{" "}
			<em>red loam over laterite</em> and <em>red loamy sand</em>, but not{" "}
			<em>shallow loam over red clay</em> or <em>red sandy loam</em>
		</p>
		<h3>Using the asterisk</h3>
		<p>
			To find all species with the root <em>march</em>, enter <kbd>march*</kbd>{" "}
			in the Species field. This will retrieve species names including{" "}
			<em>marchantii</em> and <em>marchantiorum</em>.
		</p>
		<p>
			If you are unsure of the correct spelling for a textual query, e.g.{" "}
			<em>laterite</em> or <em>lateritic</em>, in the Soil Type field, enter the
			root followed by an asterisk, e.g. <kbd>laterit*</kbd> This will retrieve
			records for all the taxa with the words <em>laterite</em> or{" "}
			<em>lateritic</em>.
		</p>
		<h3>Matching a word by text at its end</h3>
		<p>
			To match a word by the text at its end use the asterisk at the beginning
			of the value, e.g. to find all taxa published in <em>1811</em> enter{" "}
			<kbd>*1811</kbd> in the Reference field.
		</p>
		<h3>No Matches</h3>
		<p>
			If a query returns no matches, try to broaden your search criteria, or use
			different criteria that might achieve the same end result.
		</p>
		<a id="explanation"></a>
		<h3>Explanation of the query fields</h3>
		<dl>
			<dt>Family</dt>
			<dd>The plant’s family name.</dd>
			<dt>Genus</dt>
			<dd>The plant’s generic epithet (name).</dd>
			<dt>Species</dt>
			<dd>The plant’s specific epithet (name).</dd>
			<dt>Infraspecies</dt>
			<dd>The plant’s infraspecific epithet (name).</dd>
			<dt>Author</dt>
			<dd>The name of the person who published the plant’s name.</dd>
			<dt>Common Name</dt>
			<dd>The name commonly given to the plant.</dd>
			<dt>Conservation Code</dt>
			<dd>
				The <Link to="/help/conservation-codes">conservation code</Link> of the
				plant.
			</dd>
			<dt>Current</dt>
			<dd>
				Indicates the currently accepted name for the plant as decided by the
				Western Australian Herbarium. You can choose to display information
				about names that are current, non-current or both.
			</dd>
			<dt>Origin</dt>
			<dd>
				An alien plant is one not native to Western Australia, but may be
				cultivated or growing in the wild. This field retrieves taxa that are
				known to be native in their entire range, native in part of their range,
				or wholly alien.
			</dd>
			<dt>Informal</dt>
			<dd>
				In Florabase we track plant names that are yet to be formally published
				in the scientific literature. In this field you can choose to display
				taxa with manuscript names (<kbd>manuscript</kbd>; names awaiting
				publication), or phrase names (<kbd>phrase name</kbd>; recently
				recognised segregates), or all informal names (<kbd>any</kbd>).
			</dd>
			<dt>NameId</dt>
			<dd>
				The unique number given to the plant name by the Western Australian
				Herbarium.
			</dd>
			<dt>Reference</dt>
			<dd>
				The primary literature reference for the publication of the plant name.
			</dd>
			<dt>Photo</dt>
			<dd>
				To query for names with associated images (see the{" "}
				<Link to="/help/photos">photograph primer</Link> for more detail).
			</dd>
			<dt>Flower Colour</dt>
			<dd>The colour of the flower as recorded by the collector.</dd>
			<dt>Flowers In</dt>
			<dd>A range of months in which the plant is known to flower.</dd>
			<dt>Habitat</dt>
			<dd>
				Sites where the plant is found e.g. dunes, winter-wet areas, disturbed
				land.
			</dd>
			<dt>Habit</dt>
			<dd>
				The growth form of the plant. <strong>Note:</strong> Currently the
				dataset only contains growth form data for herbaceous plant taxa.
			</dd>
			<dt>Soil Type</dt>
			<dd>
				Including soil type (e.g. sand, clay, loam) soil colour and rock type
				(e.g. laterite, granite).
			</dd>
			<dt>Distribution</dt>
			<dd>
				<p>
					The following GIS layers are provided in Florabase, and up to 4 can be
					queried at once using the drop-down boxes provided.
				</p>
				<ul className="list-disc pl-5">
					<li>
						Beard’s Provinces. The phytogeographic regions published in the
						1970’s by John S. Beard.
					</li>
					<li>
						<a href="https://www.dcceew.gov.au/environment/land/nrs/science/ibra">
							Interim Biogeographic Regionalisation for Australia 7 regions{" "}
						</a>
						.
					</li>
					<li>
						Interim Biogeographic Regionalisation for Australia 7 sub-regions.
					</li>
					<li>
						Integrated Marine and Coastal Regionalisation of Australia 4.0.
					</li>
					<li>Australian Local Government Areas, 2020.</li>
				</ul>
				<p>
					Choose the name of a layer from the first drop-down box, and then one
					of the features it contains from the second drop-down box.
				</p>
				<p>
					In the last drop-down box, choose either “All” or “Any”. Choosing
					“All” will return taxa known to occur in all of the regions you
					provided, while choosing “Any” will return taxa known to occur in at
					least one of the regions you provided.
				</p>
				<p>
					There is{" "}
					<Link to="/help/maps">additional help available on our maps</Link>.
				</p>
			</dd>
			<dt>Collector</dt>
			<dd>The name of the person who collected the specimen(s).</dd>
			<dt>Collector’s Number</dt>
			<dd>The number the collector applied to the specimen.</dd>
			<dt>Sheet Number</dt>
			<dd>
				The barcode number applied to the specimen by the Western Australian
				Herbarium.
			</dd>
			<dt>Locality</dt>
			<dd>The textual location of the specimen provided by the collector.</dd>
			<dt>State</dt>
			<dd>
				The Australian state in which the specimen was found; <code>TER</code>{" "}
				refers to the Australian territories other than ACT and NT, including
				the Territory of Ashmore and Cartier Islands, while <code>EA</code>{" "}
				refers to all localities outside Australia.
			</dd>
			<dt>Origin</dt>
			<dd>The acronym of the herbarium from which specimens originated.</dd>
			<dt>Duplicates</dt>
			<dd>The acronym of herbaria which hold a duplicate of the specimen.</dd>
		</dl>
	</HelpLayout>
);

export default HelpSearchesPage;
