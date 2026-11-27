import type { ReactNode } from "react";
import { Link } from "react-router";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import { staffProfileUrl } from "../utils/key-links";

const Heading = ({ id, children }: { id?: string; children: ReactNode }) => (
	<h2
		id={id}
		className="mt-8 mb-6 font-heading text-[calc(1.325rem+0.9vw)] leading-[1.2] font-medium xl:text-[2rem]"
	>
		{children}
	</h2>
);

const P = ({ children }: { children: ReactNode }) => (
	<p className="mb-4">{children}</p>
);

/** About the WAGenera key: authors, introduction, citation and credits. */
export const WageneraAbout = () => (
	<>
		<WarningAlert variant="info" title="Start using the key" titleAs="h2">
			<p>
				<Link to="/keys#wagenera">
					Initiate a WAGenera key session by visiting the key listing page
				</Link>
				.
			</p>
		</WarningAlert>
		<Heading>Authors</Heading>
		<P>
			<a href={staffProfileUrl(860)}>TD Macfarlane</a>, L Watson and NG
			Marchant. WA Herbarium, Department of Biodiversity, Conservation and
			Attractions, 17 Dick Perry Ave, Technology Park, Western Precinct,
			Kensington WA 6151, Australia.
		</P>
		<Heading>Introduction</Heading>
		<P>
			The WAGENERA project, led by{" "}
			<a href={staffProfileUrl(860)}>Terry Macfarlane</a>, Leslie Watson &amp;
			Neville Marchant aimed to prepare a DELTA dataset of the genera and
			families of flowering plants (Angiosperms) of Western Australia. It was
			envisioned that this dataset would provide the content for an interactive
			key and scientific descriptions of the taxa. These would be delivered as
			components of Florabase, the Western Australian Herbarium’s flora
			information website.
		</P>
		<P>
			The dataset currently includes the majority of genera and virtually all
			the families of Western Australian flowering plants. The exceptions are:
			Alstromeriaceae, Cyperaceae, Eremosynaceae, Mimosaceae, Myrsinaceae,
			Rosaceae, plus Asteraceae and Poaceae for which separate databases are
			already in preparation. In addition, there are various genera of included
			families that are not currently present because of recent taxonomic
			change.
		</P>
		<P>
			This dataset is a complex one, in that it combines both family and generic
			descriptions into a single set. In order to facilitate a flexible range of
			identification tasks, we have broken the complete key into major subsets.
			The most generally useful is probably the Generic Key, which currently
			contains 1060 taxa. This includes 1053 generic and seven family-level
			entries. The latter act as surrogates for the genera in each family until
			such time as they are scored.
		</P>
		<P>
			See also the <a href="#acknowledgements">Acknowledgements</a>,{" "}
			<Link to="/keys/wagenera/references">References</Link> and{" "}
			<Link to="/help/glossary">Glossary</Link>.
		</P>
		<Heading>Citation</Heading>
		<P>
			Cite this key as:
			<br /> “Macfarlane TD, Watson L and Marchant NG (2006 onwards). ‘Western
			Australian Genera and Families of Flowering Plants — an interactive key’.
			Western Australian Herbarium, Dept. of Biodiversity, Conservation and
			Attractions, Perth.”
		</P>
		<Heading id="acknowledgements">Acknowledgements</Heading>
		<P>The authors would like to thank the following people:</P>
		<P>
			Data compilation and entry was carried out principally by Helen Coleman,
			Jan Gathe, Leslie Watson, Terena Lally, Sheila Hamilton-Brown, Ben
			Richardson and Amanda Spooner, with editing and updates by Terry
			Macfarlane. Judy Wheeler managed the data preparation in the early stages
			of the project.
		</P>
		<P>
			This key is delivered using the DELTA coding system (Dallwitz 1980) and
			the Intkey software (Dallwitz, Paine and Zurcher 1993, 1995, 2000).
		</P>
		<P>
			Seed funding for this project was provided by the Executive Director of
			the former Department of Conservation and Land Management (now the
			Department of Biodiversity, Conservation and Attractions).
		</P>
		<Heading>Production Team</Heading>
		<P>
			The keys were refined and published in Florabase by Alex Chapman, Amanda
			Spooner and Ben Richardson with funding from the Department’s{" "}
			<i>Saving Our Species</i> initiative.
		</P>
		<P>
			Testing of the key was carried out with great enthusiasm and with numerous
			suggestions for improvement by staff, volunteers and visitors at the
			Western Australian Herbarium under the supervision of Amanda Spooner. The
			testing team were Louise Biggs, James Carpenter, Skye Coffey, Robert
			Davis, Shana Gallant, Mike Hislop, Cheryl Parker, Gillian Smith and Kim
			Spence.
		</P>
		<P>
			Character images were created by the artists Ellen Hickman, Martin
			Thompson and Pat Dundas, and Amanda Spooner assembled composite sets and
			prepared them for the key. Some images in this key were reproduced with
			permission of the Australian Biological Resources Study from the{" "}
			<i>Families of Flowering Plants of Australia</i> CD, drawn by Ian
			R.H.Telford (IRT) or Kevin R. Thiele (KRT).
		</P>
	</>
);
