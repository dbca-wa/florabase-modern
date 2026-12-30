import { Link } from "react-router";
import { HelpLayout } from "@/features/help";
import { useSiteMetrics } from "@/shared/hooks/useSiteMetrics";

/** The specimen count, left blank until it has loaded. */
const SpecimenCount = () => <>{useSiteMetrics().data?.specimen_count}</>;

const HelpPage = () => (
	<HelpLayout subtitle="Introduction to Florabase" active="introduction">
		<p>
			Florabase is a dynamic and interactive resource that provides information
			about Western Australia’s extraordinary botanical diversity.
		</p>
		<p>
			You can find the current name and accepted classification, known
			distribution and conservation status of native and introduced plants,
			mosses, lichens, algae, fungi and protists. There are also photographs,
			descriptions and identification tools for a growing number of species.
		</p>
		<p>
			Florabase draws on the census of plant names managed by staff at the
			Western Australian Herbarium and data associated with more than{" "}
			<SpecimenCount />
			herbarium specimens collected from across the State and beyond. These data
			can be accessed by registered users or via the{" "}
			<a href="https://avh.chah.org.au/">Australasian Virtual Herbarium</a>.
		</p>
		<p>
			New species continue to be discovered through taxonomic research and flora
			surveys, many of which are named and described in the Herbarium’s journal{" "}
			<i>
				<Link to="/nuytsia/">Nuytsia</Link>
			</i>
			. Florabase is continually updated in accordance with the latest research
			and as herbarium specimens are reclassified or newly added to the
			collection at the Western Australian Herbarium.
		</p>
		<p>
			Florabase was first published online on 11 November 1998 and has been
			updated steadily since that time: Version{" "}
			<strong>3.1.30 (10 December 2026)</strong>; Version 3.0 (18 June 2021);
			Version 2.9 (24 September 2014); Version 2.8 (5 June 2013); Version 2.7 (1
			March 2012); Version 2.6 (25 August 2011); Version 2.5 (6 September 2007);
			Version 2 (4 July 2003); Version 1 (11 November 1998).
		</p>
		<h2>Contact Us</h2>
		<p className="last:mb-0">
			If you have any comments about this site,{" "}
			<Link to="/help/mail?id=feedback">please send us your feedback</Link>, we
			appreciate it!
		</p>
		<h2>Copyright</h2>
		<p className="last:mb-0">
			Publication or other use of information from Florabase is unauthorised
			unless that use conforms to the policy set out in our{" "}
			<strong>
				<Link to="/help/copyright#copyright">full copyright statement</Link>
			</strong>
			. Appropriate acknowledgement of the Western Australian Herbarium must
			always be given.
		</p>
	</HelpLayout>
);

export default HelpPage;
