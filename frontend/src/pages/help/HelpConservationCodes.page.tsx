import { Link } from "react-router";
import { HelpLayout } from "@/features/help";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";

const HelpConservationCodesPage = () => (
	<HelpLayout subtitle="Conservation Codes" active="conservation-codes">
		<WarningAlert variant="info">
			<p>
				A summary and definition of the Conservation Codes applied to plants in
				Western Australia may be found on our{" "}
				<a href="https://www.dbca.wa.gov.au/management/threatened-species-and-communities/nominations-listing">
					Threatened species and communities
				</a>{" "}
				page.
			</p>
		</WarningAlert>
		<p className="lead">
			Under the Biodiversity Conservation Act 2016, the Minister for Environment
			may list species of flora as threatened flora in the categories of
			critically endangered, endangered or vulnerable if they are considered to
			be in danger of extinction or otherwise following the ministerial
			guidelines.
		</p>
		<p>
			It is possible to search the Flora of Western Australia by conservation
			code paired with other search terms to generate a custom listing. Examples
			include:
		</p>
		<ul className="list-disc pl-5">
			<li>
				<Link to="/search/advanced?conscode=T">
					List all the taxon names with a conservation code of Threatened
				</Link>
				.
			</li>
			<li>
				<Link to="/search/advanced?conscode=T&layer1=IBRA&a1=SWA">
					List all the taxon names with a conservation code of Threatened that
					are known to occur in the Swan Coastal Plain IBRA region
				</Link>
				.
			</li>
		</ul>
	</HelpLayout>
);

export default HelpConservationCodesPage;
