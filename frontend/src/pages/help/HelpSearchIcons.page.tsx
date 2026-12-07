import { Link } from "react-router";
import { HelpLayout, SearchIcon } from "@/features/help";

const HelpSearchIconsPage = () => (
	<HelpLayout subtitle="About the Search Icons" active="icons">
		<p className="lead">
			Throughout Florabase we provide icons that are used to indicate a link to
			more information, or simply provide some visual information.
		</p>
		<table className="fb-table fb-table-striped">
			<thead>
				<tr>
					<th></th>
					<th>Name</th>
					<th>Description</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>
						<SearchIcon name="leaf" />
					</td>
					<td>Taxon Profile</td>
					<td>
						Indicates that a profile of this taxon is available. Follow the link
						to see everything we know about the taxon.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="key" />
					</td>
					<td>Interactive Key</td>
					<td>
						Indicates that an interactive key is available to help you identify
						taxa in this group. Follow the link to download the key and get
						started.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="camera" />
					</td>
					<td>Photograph</td>
					<td>
						Indicates that a photograph of the taxon is available. Follow the
						link to see the photograph. See the{" "}
						<Link to="/help/photos">photograph primer</Link> for more
						information.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="seedling" />
					</td>
					<td>Specimens</td>
					<td>
						Indicates that specimens of this taxon are available. Follow the
						link to see them. Please note that you{" "}
						<Link to="/signup">need an account</Link> to access this area of
						Florabase.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="square-t" />
					</td>
					<td>Threatened</td>
					<td>
						Indicates that the associated taxon name is considered{" "}
						<Link to="/help/conservation-codes">
							threatened in Western Australia
						</Link>
						.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="square-x" />
					</td>
					<td>Presumed Extinct</td>
					<td>
						Indicates that the associated taxon name is considered{" "}
						<Link to="/help/conservation-codes">
							presumed extinct in Western Australia
						</Link>
						.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="square-1" />
					</td>
					<td>Priority 1</td>
					<td>
						Indicates that the associated taxon name is considered to be a{" "}
						<Link to="/help/conservation-codes">
							priority 1 taxon in Western Australia
						</Link>
						.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="square-2" />
					</td>
					<td>Priority 2</td>
					<td>
						Indicates that the associated taxon name is considered to be a{" "}
						<Link to="/help/conservation-codes">
							priority 2 taxon in Western Australia
						</Link>
						.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="square-3" />
					</td>
					<td>Priority 3</td>
					<td>
						Indicates that the associated taxon name is considered to be a{" "}
						<Link to="/help/conservation-codes">
							priority 3 taxon in Western Australia
						</Link>
						.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="square-4" />
					</td>
					<td>Priority 4</td>
					<td>
						Indicates that the associated taxon name is considered to be a{" "}
						<Link to="/help/conservation-codes">
							priority 4 taxon in Western Australia
						</Link>
						.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="square-5" />
					</td>
					<td>Priority 5</td>
					<td>
						Indicates that the associated taxon name is considered to be a{" "}
						<Link to="/help/conservation-codes">
							priority 5 taxon in Western Australia
						</Link>
						.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="star-half" />
					</td>
					<td>Mixed Naturalised Status</td>
					<td>
						Indicates that the associated taxon name is considered to be native
						in part of its range and naturalised elsewhere.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="star" />
					</td>
					<td>Alien</td>
					<td>
						Indicates that the associated taxon name is considered to be alien
						to Western Australia. This means it is a weed, or it is naturalised.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="star-exclamation" />
					</td>
					<td>Uncertain Naturalised Status</td>
					<td>
						Indicates that the associated taxon name’s naturalisation status in
						Western Australia is not certain.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="square-dashed" />
					</td>
					<td>Native and not threatened</td>
					<td>
						Indicates that the associated taxon name is considered to be native
						and not threatened. It may still be non-current.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="shield-check" />
					</td>
					<td>Current</td>
					<td>
						Indicates that the taxon name is considered to be current. Tap the
						button to see more information about the relationship of the taxon
						name to others. Read <Link to="/help/names">more about names</Link>.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="xmark" />
					</td>
					<td>Not Current</td>
					<td>
						Indicates that the taxon name is considered to be non-current. Other
						names are considered to be more correct by Herbarium scientists. Tap
						the button to see more information about the relationship of the
						taxon name to others. Read{" "}
						<Link to="/help/names">more about names</Link>.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="wrench" />
					</td>
					<td>Correction</td>
					<td>
						Indicates that a correction form is available that may be used to
						provide feedback on the name to Herbarium staff.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="chevrons-right" />
					</td>
					<td>Navigation (down)</td>
					<td>
						Indicates that more information is available on the taxonomic group.
						Clicking the icon opens the group, displaying the group’s child
						taxa.
					</td>
				</tr>
				<tr>
					<td>
						<SearchIcon name="chevrons-down" />
					</td>
					<td>Navigation (up)</td>
					<td>
						Indicates that the next level down in the taxonomic hierarchy is
						open showing information for that taxonomic group. Clicking the icon
						closes that group.
					</td>
				</tr>
			</tbody>
		</table>
	</HelpLayout>
);

export default HelpSearchIconsPage;
