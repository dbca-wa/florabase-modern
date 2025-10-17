import { Alert, AlertDescription } from "@/shared/components/ui/alert";

const BrowseKeyWageneraPage = () => {
	return (
		<main id="main-content" className="container mx-auto px-4 py-6">
			{/* Start Using Key Alert */}
			<Alert className="mb-6 bg-blue-50 border-blue-200">
				<div className="flex items-start gap-3">
					<i className="fa-duotone fa-square-info fa-fw fa-2x text-blue-500 mt-1"></i>
					<div className="flex-1">
						<h4 className="text-lg font-semibold mb-2 text-blue-800">
							Start using the key
						</h4>
						<AlertDescription>
							<a
								href="/keys/#wagenera"
								className="min-h-[44px] touch-manipulation inline-block text-blue-600 underline hover:text-blue-800"
							>
								Initiate a WAGenera key session by visiting the
								key listing page
							</a>
							.
						</AlertDescription>
					</div>
				</div>
			</Alert>

			{/* Authors Section */}
			<section className="mb-8">
				<h2 className="text-2xl font-bold mb-4">Authors</h2>
				<p className="text-gray-700 leading-relaxed">
					<a
						href="/staff/860"
						target="_blank"
						rel="noopener noreferrer"
						className="min-h-[44px] touch-manipulation inline-block text-blue-600 underline hover:text-blue-800"
					>
						TD Macfarlane
					</a>
					, L Watson and NG Marchant. WA Herbarium, Department of
					Biodiversity, Conservation and Attractions, 17 Dick Perry
					Ave, Technology Park, Western Precinct, Kensington WA 6151,
					Australia.
				</p>
			</section>

			{/* Introduction Section */}
			<section className="mb-8">
				<h2 className="text-2xl font-bold mb-4">Introduction</h2>
				<div className="space-y-4 text-gray-700 leading-relaxed">
					<p>
						The WAGENERA project, led by{" "}
						<a
							href="/staff/860"
							target="_blank"
							rel="noopener noreferrer"
							className="min-h-[44px] touch-manipulation inline-block text-blue-600 underline hover:text-blue-800"
						>
							Terry Macfarlane
						</a>
						, Leslie Watson &amp; Neville Marchant aimed to prepare
						a DELTA dataset of the genera and families of flowering
						plants (Angiosperms) of Western Australia. It was
						envisioned that this dataset would provide the content
						for an interactive key and scientific descriptions of
						the taxa. These would be delivered as components of
						FloraBase, the Western Australian Herbarium's flora
						information website.
					</p>

					<p>
						The dataset currently includes the majority of genera
						and virtually all the families of Western Australian
						flowering plants. The exceptions are: Alstromeriaceae,
						Cyperaceae, Eremosynaceae, Mimosaceae, Myrsinaceae,
						Rosaceae, plus Asteraceae and Poaceae for which separate
						databases are already in preparation. In addition, there
						are various genera of included families that are not
						currently present because of recent taxonomic change.
					</p>

					<p>
						This dataset is a complex one, in that it combines both
						family and generic descriptions into a single set. In
						order to facilitate a flexible range of identification
						tasks, we have broken the complete key into major
						subsets. The most generally useful is probably the
						Generic Key, which currently contains 1060 taxa. This
						includes 1053 generic and seven family-level entries.
						The latter act as surrogates for the genera in each
						family until such time as they are scored.
					</p>

					<p>
						See also the{" "}
						<a
							href="#acknowledgements"
							className="min-h-[44px] touch-manipulation inline-block text-blue-600 underline hover:text-blue-800"
						>
							Acknowledgements
						</a>
						,{" "}
						<a
							href="/keys/wagenera/references"
							className="min-h-[44px] touch-manipulation inline-block text-blue-600 underline hover:text-blue-800"
						>
							References
						</a>{" "}
						and{" "}
						<a
							href="/help/glossary"
							className="min-h-[44px] touch-manipulation inline-block text-blue-600 underline hover:text-blue-800"
						>
							Glossary
						</a>
						.
					</p>
				</div>
			</section>

			{/* Citation Section */}
			<section className="mb-8">
				<h2 className="text-2xl font-bold mb-4">Citation</h2>
				<div className="bg-gray-50 border-l-4 border-blue-500 p-4 rounded-r-md">
					<p className="text-gray-700 leading-relaxed">
						Cite this key as:
						<br />
						<span className="font-medium">
							"Macfarlane TD, Watson L and Marchant NG (2006
							onwards). 'Western Australian Genera and Families of
							Flowering Plants — an interactive key'. Western
							Australian Herbarium, Dept. of Biodiversity,
							Conservation and Attractions, Perth."
						</span>
					</p>
				</div>
			</section>

			{/* Acknowledgements Section */}
			<section id="acknowledgements" className="mb-8">
				<h2 className="text-2xl font-bold mb-4">Acknowledgements</h2>
				<div className="space-y-4 text-gray-700 leading-relaxed">
					<p>The authors would like to thank the following people:</p>

					<p>
						Data compilation and entry was carried out principally
						by Helen Coleman, Jan Gathe, Leslie Watson, Terena
						Lally, Sheila Hamilton-Brown, Ben Richardson and Amanda
						Spooner, with editing and updates by Terry Macfarlane.
						Judy Wheeler managed the data preparation in the early
						stages of the project.
					</p>

					<p>
						This key is delivered using the DELTA coding system
						(Dallwitz 1980) and the Intkey software (Dallwitz, Paine
						and Zurcher 1993, 1995, 2000).
					</p>

					<p>
						Seed funding for this project was provided by the
						Executive Director of the former Department of
						Conservation and Land Management (now the Department of
						Biodiversity, Conservation and Attractions).
					</p>
				</div>
			</section>

			{/* Production Team Section */}
			<section className="mb-8">
				<h2 className="text-2xl font-bold mb-4">Production Team</h2>
				<div className="space-y-4 text-gray-700 leading-relaxed">
					<p>
						The keys were refined and published in FloraBase by Alex
						Chapman, Amanda Spooner and Ben Richardson with funding
						from the Department's <i>Saving Our Species</i>{" "}
						initiative.
					</p>

					<p>
						Testing of the key was carried out with great enthusiasm
						and with numerous suggestions for improvement by staff,
						volunteers and visitors at the Western Australian
						Herbarium under the supervision of Amanda Spooner. The
						testing team were Louise Biggs, James Carpenter, Skye
						Coffey, Robert Davis, Shana Gallant, Mike Hislop, Cheryl
						Parker, Gillian Smith and Kim Spence.
					</p>

					<p>
						Character images were created by the artists Ellen
						Hickman, Martin Thompson and Pat Dundas, and Amanda
						Spooner assembled composite sets and prepared them for
						the key. Some images in this key were reproduced with
						permission of the Australian Biological Resources Study
						from the{" "}
						<i>Families of Flowering Plants of Australia</i> CD,
						drawn by Ian R.H.Telford (IRT) or Kevin R. Thiele (KRT).
					</p>
				</div>
			</section>
		</main>
	);
};

export default BrowseKeyWageneraPage;
