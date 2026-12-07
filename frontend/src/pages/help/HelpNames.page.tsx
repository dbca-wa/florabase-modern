import { FaBookmark } from "react-icons/fa6";
import { HelpLayout } from "@/features/help";

const Bookmark = () => (
	<span className="absolute top-1 -left-8 w-8 text-center text-[#ced4da]">
		<FaBookmark className="inline-block h-4 w-auto align-top" aria-hidden />
	</span>
);

const HelpNamesPage = () => (
	<HelpLayout
		subtitle="Categories of Plant Name in use at the WA Herbarium"
		active="names"
	>
		<p>
			This primer aims to explain the various categories of plant name used at
			the WA Herbarium and throughout Florabase. The content has been adapted
			from Chapman (2000). It covers:
		</p>
		<ul className="list-disc pl-5">
			<li>
				<a href="#scientific">Scientific names</a>
			</li>
			<li>
				<a href="#phrase">Phrase names</a>
			</li>
			<li>
				<a href="#manuscript">Manuscript names</a>
			</li>
			<li>
				<a href="#common">Common names</a>
			</li>
			<li>
				<a href="#synonyms">Synonyms and other non-current names</a>
			</li>
			<li>
				<a href="#references">References</a>
			</li>
		</ul>
		<h2 id="scientific">Scientific names</h2>
		<p>
			A scientific name for each plant taxon consists of the genus and species
			name, and sometimes also the lowest ranked infraspecific name (ie.
			subspecies, variety or forma). It is usual to provide the author(s) after
			the scientific name, often in abbreviated form, to indicate who published
			the name as well as to verify its validity. An authors name in brackets
			indicates an earlier combination under a different genus or species
			(respectively) and is followed by the name of the author who has assigned
			the taxon to its current placement. Brummitt and Powell (1992) is the
			standard followed for citing authors of plant names.
		</p>
		<p>
			Hybrid taxa are indicated by the use of the symbol ‘×’, either preceding
			the name in the case of formally named hybrids, or conjoining the epithets
			of the two parent taxa.
		</p>
		<p>
			Florabase, following the Census of Western Australian Plants database,
			catalogues taxa with as yet unpublished names. These are names that have
			been proposed or otherwise assigned and may be in use to some extent
			within the botanical community but are yet to be written up and formally
			published according to the International Code of Botanical Nomenclature
			(ICBN, Greuter <i>et al.</i>, 2000). Note that it is not the intention of
			the WA Herbarium to publish new taxa or new combinations within Florabase.
			As specified in the ICBN, names can still only be effectively and validly
			published in printed form and by meeting specific criteria.
		</p>
		<p>
			Systems in place at the Western Australian Herbarium track these names and
			upon publication of the scientific names, unpublished names are treated as
			informal synonyms. They fall into two distinct categories, which generally
			reflect different stages along the path to publication of a scientific
			plant name.
		</p>
		<h2 id="phrase">Phrase names</h2>
		<p>
			The term ‘phrase name’ has traditionally been used to refer to the names
			given to species prior to the Linnaean system of binomial classification
			first proposed in 1753. In 1992 the term phrase name was given an updated
			definition at an early meeting of the Australian Herbarium Information
			Systems Committee (HISCOM) when a formula was adopted to assist
			institutions to assign a reliable ‘handle’ for putative new species yet to
			be formally described by taxonomic specialists.
		</p>
		<p>
			The species phrase name contains four components — the generic name, a
			rank indicator, a geographic or morphological identifier and a collector’s
			name and number representing a herbarium specimen vouchering the concept
			of the new species.
		</p>
		<p>
			This last component is especially important as it ties the phrase name to
			a physical representative of the species which is useful when (as is
			commonly the case in preliminary stages) no other documentation about the
			new taxon is available. In this respect it has some similarity in purpose
			to the type concept used in the formal taxonomic naming process. However,
			it is important to note that there is no actual or inferred connection
			between the specimen used to voucher a phrase name and any subsequent
			assignment of type status if the taxon is ultimately formally recognised.
		</p>
		<table className="fb-table">
			<caption>
				<strong>Table 1.</strong> Example phrase name formulas and examples.
			</caption>
			<tbody>
				<tr>
					<th></th>
					<th>Formula</th>
					<th>Example</th>
				</tr>
				<tr>
					<th>For species</th>
					<td>
						<i>Genus</i> sp. identifier (collector’s name and number)
					</td>
					<td>
						<i>Pterostylis</i> sp. crinkled leaf (G.J. Keighery 13426)
					</td>
				</tr>
				<tr>
					<th>For infraspecies</th>
					<td>
						<i>Genus species</i> author rank identifier (collectors name and
						number)
					</td>
					<td>
						<i>Acacia mutabilis</i> Maslin subsp. Young River (G.F. Craig 2052)
					</td>
				</tr>
			</tbody>
		</table>
		<h2 id="manuscript">Manuscript names</h2>
		<p>
			During the formal process of researching, describing and publishing a name
			for a new species, which can often take a number of years, a manuscript
			name may be proposed, usually by the researcher studying the species. This
			is a name under which information is accumulated during preparation of the
			manuscript document.
		</p>
		<p>
			While a manuscript name is commonly the same as the formal name under
			which a taxon is eventually published, it is still a working hypothesis
			until that time and can be subsumed into an existing taxon or given
			another name if desired by the author. A manuscript name is usually in a
			Latinised form in line with publication requirements. To avoid the
			possibility that a manuscript name is mistaken for a published one we
			append an ‘ms’ after the name to indicate its informal status.
		</p>
		<h2 id="common">Common names</h2>
		<p>
			Non-scientific names for common taxa were initially sourced from Eleanor
			Bennett’s publication Common and Aboriginal Names of Western Australian
			Plant Species (Bennett, 1993). Subsequently a selection of common names by
			Roger Fryer (Botanic Gardens and Parks Authority) was used when more than
			one was available in Bennett’s list, on the basis that adopting the same
			common names set was useful.
		</p>
		<p>
			However, little work has been done on common names for Western Australian
			plants with respect to the many significant taxonomic changes since
			Bennett’s book was produced. Florabase therefore is not intended to be an
			authoritative listing of common names and they are given here simply as a
			general guide for those who find them useful. For a brief commentary on
			the utility of common names see Kanis, Crisp and Orchard (1999, pp.
			128–9).
		</p>
		<h2 id="synonyms">Synonyms and other non-current names</h2>
		<p>
			Superseded plant names are tracked by the databases underlying Florabase,
			and their continued presence is intended to help readers familiarise
			themselves with the latest taxonomic concepts so that known plant names no
			longer accepted can be looked up and the currently accepted name and
			placement found.
		</p>
		<p>
			These non-current names are categorised here in a manner similar to Green
			(1985). Taxonomic and nomenclatural synonyms have arisen due to the
			taxonomic changes resulting from systematic research. In addition, some
			plant names previously used in publications on the State’s flora have now
			been found to have been misapplied against different WA species, while
			others have been found not to occur within the State at all and have been
			excluded.
		</p>
		<ul className="list-disc pl-5">
			<li>
				<strong>Taxonomic synonym</strong> — a species name now considered to
				apply to a taxon with a prior established name. In general the earliest
				applicable name has priority.
			</li>
			<li>
				<strong>Nomenclatural synonym</strong> — most commonly, a species name
				transferred to another genus and with a new combination of genus and
				species epithet referring to the taxon.
			</li>
			<li>
				<strong>Misapplied name</strong> — a name used in the botanical
				literature but now considered to refer to one or more different WA taxa.
			</li>
			<li>
				<strong>Excluded name</strong> — a name used in the botanical literature
				that actually refers to one or more different taxa never occurring in
				WA.
			</li>
		</ul>
		<h2 id="references">References</h2>
		<ul className="mb-4 ml-6 list-none pl-0">
			<li className="relative">
				<Bookmark /> Bennett, E.M. (1993).{" "}
				<i>Common and Aboriginal names of Western Australian plants</i> — 2nd
				edn, Wildflower Society of W.A., Eastern Hills Branch, W.A.
			</li>
			<li className="relative">
				<Bookmark /> Brummitt, R.K and Powell, C.E. (eds). (1992).{" "}
				<i>Authors of Plant Names.</i> Royal Botanic Gardens, Kew.
			</li>
			<li className="relative">
				<Bookmark /> Chapman, A.R. (2000). Introduction. <i>In:</i> Paczkowska,
				G. and Chapman, A.R.,{" "}
				<i>The Western Australian Flora — A Descriptive Catalogue</i>.
				Wildflower Society of WA, WA Herbarium, Kings Park &amp; Botanic
				Gardens, Perth.
			</li>
			<li className="relative">
				<Bookmark /> Green, J.W. (1985). Census of the Vascular Plants of
				Western Australia. 2nd edn. Western Australian Herbarium, Perth.
			</li>
			<li className="relative">
				<Bookmark /> Greuter, W., McNeill, J., Barrie, F.R., Burdet, H.M.,
				Demoulin, V., Filgueiras, T.S., Nicolson, D.H., Silva, P.C., Skog, J.E.,
				Trehane, P., Turland, N.J., Hawksworth, D.L. (editors &amp; compilers)
				(2000).{" "}
				<i>International Code of Botanical Nomenclature (Saint Louis Code)</i>{" "}
				adopted by the Sixteenth International Botanical Congress St. Louis,
				Missouri, July–August 1999. Koeltz Scientific Books, Konigstein.
			</li>
			<li className="relative">
				<Bookmark /> Kanis, A., Crisp, M.D. and Orchard, A.E., (1999).
				Classification, Phylogeny and the Flora of Australia <i>In:</i>{" "}
				<i>Flora of Australia, Volume 1, Introduction</i>, 2nd edn. ABRS/CSIRO
				Australia, Melbourne.
			</li>
		</ul>
	</HelpLayout>
);

export default HelpNamesPage;
