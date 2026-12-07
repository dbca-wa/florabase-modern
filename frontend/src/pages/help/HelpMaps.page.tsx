import { Link } from "react-router";
import { HelpLayout, HelpMap } from "@/features/help";
import {
	FbCard,
	FbCardBody,
	FbCardHeader,
} from "@/shared/components/layout/FbCard";

const HelpMapsPage = () => (
	<HelpLayout subtitle="Maps" active="maps">
		<HelpMap />
		<p>
			The maps in Florabase are based on IBRA 7, IMCRA 4, and the Department’s
			Local Government Areas dataset as of 2020. As in previous versions of
			Florabase, Beard’s Provinces are supported as sets of IBRA Bioregions.
			Each map is provided with different embedded resources, depending on the
			taxonomic rank of the name being illustrated:
		</p>
		<ul className="list-disc pl-5">
			<li>
				For families and genera, we provide a heat map that indicates the most
				common occurrence of specimens lodged in the WA Herbarium. Darker
				colours indicate more specimens are found in the vicinity.
			</li>
			<li>
				For species and ranks below this, we provide a map containing markers
				for each specimen identified to that name.
			</li>
		</ul>
		<p>
			Where a taxon name contains child names (e.g. a species with distinct
			subspecies), the specimens for the child names are displayed in the parent
			map as in previous versions of Florabase.
		</p>
		<p>
			All maps additionally include layers for IBRA and IMCRA bioregions to make
			it easier for you to compare the distribution of specimens against these
			standards.
		</p>
		<p>
			Please note that the WA Herbarium specimen database is the only source of
			specimen data for our mapping tool. There are other herbaria that hold
			specimens of Western Australian plants and these can be found at{" "}
			<a href="https://avh.chah.org.au/">AVH</a>.
		</p>
		<FbCard className="mb-4">
			<FbCardHeader>Note</FbCardHeader>
			<FbCardBody>
				<p className="last:mb-0">
					Our policy on access to Florabase maps is available in our{" "}
					<Link to="/help/copyright" className="[&+&]:ml-4">
						Copyright and Conditions of Use
					</Link>
					.
				</p>
			</FbCardBody>
		</FbCard>
	</HelpLayout>
);

export default HelpMapsPage;
