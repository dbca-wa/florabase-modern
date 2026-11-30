import type { ReactNode } from "react";
import {
	NuytsiaHeading,
	NuytsiaLayout,
	SectionHeading,
} from "@/features/nuytsia";
const AVH_URL = "https://avh.chah.org.au/";
const Abbr = ({ children }: { children: string }) => (
	<abbr className="text-[90%] uppercase no-underline">{children}</abbr>
);
const LINKS: { href: string; label: ReactNode }[] = [
	{
		href: "https://biodiversity.org.au/nsl/",
		label: (
			<>
				National Species List (<Abbr>NSL</Abbr>)
			</>
		),
	},
	{
		href: "https://www.biodiversitylibrary.org/",
		label: (
			<>
				Biodiversity Heritage Library (<Abbr>BHL</Abbr>)
			</>
		),
	},
	{
		href: "https://archive.org/details/compositionofsci00brow",
		label: "Composition of Scientific Words (Brown)",
	},
	{ href: "https://sweetgum.nybg.org/science/ih/", label: "Index Herbariorum" },
	{
		href: "http://www.iapt-taxon.org/nomen/main.php",
		label: "International Code of Nomenclature for algae, fungi, and plants",
	},
	{
		href: "https://ipni.org/",
		label: (
			<>
				International Plant Name Index (<Abbr>IPNI</Abbr>)
			</>
		),
	},
	{
		href: "https://www.sil.si.edu/DigitalCollections/tl-2/index.cfm",
		label: (
			<>
				Taxonomic Literature II (<Abbr>TL-2</Abbr>)
			</>
		),
	},
];
const List = ({ children }: { children: ReactNode }) => (
	<ul className="mb-4 list-disc pl-8">{children}</ul>
);
/** Dictionaries, nomenclature sources and mapping tools useful to authors. */
const NuytsiaResourcesPage = () => (
	<NuytsiaLayout page="resources">
		<NuytsiaHeading>Resources for Authors</NuytsiaHeading>
		<div className="mb-12 rounded-fb border border-black/[0.176] bg-white">
			<div className="p-4">
				<h3
					id="dictionary"
					className="mb-2 font-heading text-xl leading-[1.2] font-medium"
				>
					Scientific Plant Names Dictionary
				</h3>
				<p className="mb-4">
					A Microsoft Word-compatible custom dictionary which contains all
					family, generic, species and infraspecies names in current use for
					Western Australian plants. The dictionary now contains scientific
					names for those non-vascular plants and fungi now covered in Florabase
					databases, as well as synonyms of current names in use.
				</p>
				<a href="/help/resources/dictionary/wacensus2022.dic" download>
					Download the dictionary
				</a>
			</div>
		</div>
		<SectionHeading>
			Nomenclature, Literature Citation, Authorities
		</SectionHeading>
		<List>
			{LINKS.map((link) => (
				<li key={link.href}>
					<a href={link.href}>{link.label}</a>
				</li>
			))}
		</List>
		<SectionHeading>Mapping</SectionHeading>
		<List>
			<li>
				<a href={AVH_URL}>
					Australasian Virtual Herbarium (<Abbr>AVH</Abbr>)
				</a>
			</li>
			<li>
				<a href="https://diva-gis.org/">DIVA-GIS</a>
			</li>
		</List>
	</NuytsiaLayout>
);
export default NuytsiaResourcesPage;
