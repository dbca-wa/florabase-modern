import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";

const NuytsiaResourcesPage = () => {
	const journalCoverImage = "/images/nuytsia-cover.jpg";

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Page Title */}
					<h2 className="display-6 mb-4">Other Resources</h2>

					{/* Scientific Plant Names Dictionary */}
					<div className="row row-cols-1 mb-5">
						<div className="col">
							<Card>
								<CardHeader>
									<CardTitle id="dictionary">
										Scientific Plant Names Dictionary
									</CardTitle>
								</CardHeader>
								<CardContent>
									<p className="card-text mb-4">
										A Microsoft Word-compatible custom
										dictionary which contains all family,
										generic, species and infraspecies names
										in current use for Western Australian
										plants. The dictionary now contains
										scientific names for those non-vascular
										plants and fungi now covered in
										FloraBase databases, as well as synonyms
										of current names in use.
									</p>

									<a
										href="/help/resources/dictionary/wacensus2022.dic"
										download
										className="text-blue-600 underline font-medium inline-flex items-center gap-2 min-h-[44px] py-2"
									>
										<i className="fa-solid fa-download"></i>
										Download the dictionary
									</a>
								</CardContent>
							</Card>
						</div>
					</div>

					{/* Nomenclature, Literature Citation, Authorities */}
					<section className="mb-5">
						<h2 className="h3 mb-3">
							Nomenclature, Literature Citation, Authorities
						</h2>
						<ul className="space-y-2">
							<li className="mb-2">
								<a
									href="https://biodiversity.org.au/nsl/"
									className="text-blue-600 underline"
								>
									National Species List (
									<abbr className="initialism">NSL</abbr>)
								</a>{" "}
								featuring{" "}
								<a
									href="https://biodiversity.org.au/nsl/services/search/taxonomy"
									className="text-blue-600 underline"
								>
									Australian Plant Census (
									<abbr className="initialism">APC</abbr>)
								</a>{" "}
								and{" "}
								<a
									href="https://biodiversity.org.au/nsl/services/search/names"
									className="text-blue-600 underline"
								>
									Australian Plant Name Index (
									<abbr className="initialism">APNI</abbr>)
								</a>
							</li>
							<li className="mb-2">
								<a
									href="https://www.biodiversitylibrary.org/"
									className="text-blue-600 underline"
								>
									Biodiversity Heritage Library (
									<abbr className="initialism">BHL</abbr>)
								</a>
							</li>
							<li className="mb-2">
								<a
									href="https://archive.org/details/compositionofsci00brow"
									className="text-blue-600 underline"
								>
									Composition of Scientific Words (Brown)
								</a>
							</li>
							<li className="mb-2">
								<a
									href="https://sweetgum.nybg.org/science/ih/"
									className="text-blue-600 underline"
								>
									Index Herbariorum
								</a>
							</li>
							<li className="mb-2">
								<a
									href="http://www.iapt-taxon.org/nomen/main.php"
									className="text-blue-600 underline"
								>
									International Code of Nomenclature for
									algae, fungi, and plants
								</a>
							</li>
							<li className="mb-2">
								<a
									href="https://ipni.org/"
									className="text-blue-600 underline"
								>
									International Plant Name Index (
									<abbr className="initialism">IPNI</abbr>)
								</a>
							</li>
							<li className="mb-2">
								<a
									href="https://www.sil.si.edu/DigitalCollections/tl-2/index.cfm"
									className="text-blue-600 underline"
								>
									Taxonomic Literature II (
									<abbr className="initialism">TL-2</abbr>)
								</a>
							</li>
						</ul>
					</section>

					{/* Mapping */}
					<section className="mb-5">
						<h2 className="h3 mb-3">Mapping</h2>
						<ul className="space-y-2">
							<li className="mb-2">
								<a
									href="https://avh.ala.org.au/"
									className="text-blue-600 underline"
								>
									Australasian Virtual Herbarium (
									<abbr className="initialism">AVH</abbr>)
								</a>
							</li>
							<li className="mb-2">
								<a
									href="https://diva-gis.org/"
									className="text-blue-600 underline"
								>
									DIVA-GIS
								</a>
							</li>
						</ul>
					</section>

					{/* Additional Resources Section */}
					<section className="mb-5">
						<h2 className="h3 mb-3">Additional Resources</h2>
						<div className="row row-cols-1 row-cols-md-2 g-3">
							<div className="col">
								<Card className="h-100">
									<CardHeader>
										<CardTitle className="h5">
											Research Tools
										</CardTitle>
									</CardHeader>
									<CardContent>
										<ul className="list-unstyled space-y-2">
											<li>
												<a
													href="https://biodiversity.org.au/nsl/"
													className="text-blue-600 underline d-block min-h-[44px] py-1"
												>
													National Species List
												</a>
											</li>
											<li>
												<a
													href="https://ipni.org/"
													className="text-blue-600 underline d-block min-h-[44px] py-1"
												>
													International Plant Name
													Index
												</a>
											</li>
											<li>
												<a
													href="https://www.biodiversitylibrary.org/"
													className="text-blue-600 underline d-block min-h-[44px] py-1"
												>
													Biodiversity Heritage
													Library
												</a>
											</li>
										</ul>
									</CardContent>
								</Card>
							</div>
							<div className="col">
								<Card className="h-100">
									<CardHeader>
										<CardTitle className="h5">
											Mapping & Distribution
										</CardTitle>
									</CardHeader>
									<CardContent>
										<ul className="list-unstyled space-y-2">
											<li>
												<a
													href="https://avh.ala.org.au/"
													className="text-blue-600 underline d-block min-h-[44px] py-1"
												>
													Australasian Virtual
													Herbarium
												</a>
											</li>
											<li>
												<a
													href="https://diva-gis.org/"
													className="text-blue-600 underline d-block min-h-[44px] py-1"
												>
													DIVA-GIS Software
												</a>
											</li>
											<li>
												<a
													href="/help/maps"
													className="text-blue-600 underline d-block min-h-[44px] py-1"
												>
													FloraBase Mapping Help
												</a>
											</li>
										</ul>
									</CardContent>
								</Card>
							</div>
						</div>
					</section>
				</main>

				{/* Sidebar */}
				<div className="col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar
						journalCoverImage={journalCoverImage}
						currentPage="nuytsia-resources"
					/>
				</div>
			</div>
		</div>
	);
};

// Nuytsia Sidebar Component (reused)
const NuytsiaSidebar = ({
	journalCoverImage,
	currentPage,
}: {
	journalCoverImage: string;
	currentPage?: string;
}) => {
	return (
		<Card className="bg-light mt-5 mt-lg-0">
			<img
				src={journalCoverImage}
				className="img-fluid card-img-top"
				title="Current issue of Nuytsia"
				alt="Nuytsia journal cover"
				onError={(e) => {
					// Fallback for missing image
					e.currentTarget.src =
						"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjcwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5OdXl0c2lhIENvdmVyPC90ZXh0Pjwvc3ZnPg==";
				}}
			/>

			<div className="list-group list-group-flush border-top-0">
				<a
					href="/nuytsia/"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-index" ? "active" : ""
					}`}
				>
					<em>Nuytsia</em> Home
				</a>
				<a
					href="/nuytsia/current"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-current" ? "active" : ""
					}`}
				>
					Current Issue
				</a>
				<a
					href="/nuytsia/issues"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-issues" ? "active" : ""
					}`}
				>
					All Issues
				</a>
				<a
					href="/nuytsia/search"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-search" ? "active" : ""
					}`}
				>
					<strong>Search</strong> <em>Nuytsia</em>
				</a>
				<a
					href="/nuytsia/authors"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-authors" ? "active" : ""
					}`}
				>
					For Authors
				</a>
				<a
					href="/nuytsia/resources"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-resources" ? "active" : ""
					}`}
				>
					Other Resources
				</a>
				<a
					href="/nuytsia/contact"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-contact" ? "active" : ""
					}`}
				>
					Contact <em>Nuytsia</em>
				</a>
			</div>

			<div className="d-flex mx-3 my-2">
				<div className="flex-shrink-0">
					<a
						className="text-reset"
						href="/nuytsia/news"
						title="Publication Alert news feed"
					>
						<i className="fa-solid fa-square-rss fa-2x"></i>
					</a>
				</div>
				<div className="flex-grow-1 ms-3">
					Subscribe to our{" "}
					<a href="/nuytsia/news" className="text-blue-600 underline">
						<strong>Publication Alert</strong> news feed
					</a>
					.
					<span className="small">
						(
						<a
							href="https://en.wikipedia.org/wiki/Web_feed"
							className="text-blue-600 underline"
						>
							What is this?
						</a>
						)
					</span>
				</div>
			</div>
		</Card>
	);
};

export default NuytsiaResourcesPage;
