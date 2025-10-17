import React from "react";
import { useParams } from "react-router-dom";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

interface SpeciesProfileData {
	id: string;
	name: string;
	is_current: boolean;
	has_brief: boolean;
	has_reference: boolean;
	has_editor: boolean;
	editor?: string;
	reference?: string;
	is_species_or_lower: boolean;
	conservation_code?: string;
	conservation_code_long: string;
	has_conservation_code: boolean;
	is_threatened_code: boolean;
	is_alien: boolean;
	is_naturalised_mixed: boolean;
	is_naturalised_uncertain: boolean;
	is_native: boolean;
	brief_description?: string;
	has_updated_by: boolean;
	updated_by?: string;
	updated_on?: string;
	has_photo: boolean;
	photo_figures?: Array<{
		src: string;
		title: string;
		first: boolean;
	}>;
	has_scientific: boolean;
	scientific_descriptions?: Array<{
		content: string[];
		compiler?: string;
		modified_on?: string;
	}>;
	has_distribution: boolean;
	distribution_ibra?: string;
	distribution_ibra_sub?: string;
	distribution_imcra?: string;
	distribution_lga?: string;
	has_key: boolean;
	has_management_notes: boolean;
	management_notes?: Array<{
		content: string[];
		compiler?: string;
		modified_on?: string;
	}>;
	has_nuytsia_articles: boolean;
	nuytsia_articles?: Array<{
		title: string;
		authors: string;
		volume: string;
		pages: string;
		year: string;
	}>;
	has_taxlit_data: boolean;
	taxlit?: Array<{
		authors: string;
		published_on: string;
		title: string;
		publisher?: string;
		place?: string;
	}>;
	max_zoom: number;
}

const BrowseProfile: React.FC = () => {
	const { id } = useParams<{ id: string }>();

	// Mock data - in real implementation, this would come from API
	const entry: SpeciesProfileData = {
		id: id || "1",
		name: "Acacia acuminata",
		is_current: true,
		has_brief: true,
		has_reference: true,
		has_editor: true,
		editor: "B.R. Maslin",
		reference: "Flora of South Australia 2: 891 (1986)",
		is_species_or_lower: true,
		conservation_code: "P1",
		conservation_code_long: "Priority One - Poorly Known",
		has_conservation_code: true,
		is_threatened_code: false,
		is_alien: false,
		is_naturalised_mixed: false,
		is_naturalised_uncertain: false,
		is_native: true,
		brief_description:
			"Shrub or tree, 2-8 m high. Bark smooth, grey. Branchlets angular to terete, glabrous or sparsely hairy. Phyllodes narrowly elliptic to linear, 4-12 cm long, 3-15 mm wide, acute to acuminate, thin, green, glabrous; longitudinal nerves numerous, close, parallel; marginal nerve distinct.",
		has_updated_by: true,
		updated_by: "Western Australian Herbarium",
		updated_on: "2023",
		has_photo: true,
		photo_figures: [
			{
				src: "/images/species/acacia-acuminata-1.jpg",
				title: "Acacia acuminata - habit",
				first: true,
			},
		],
		has_scientific: true,
		scientific_descriptions: [
			{
				content: [
					"Shrub or tree, 2-8 m high. Bark smooth, grey. Branchlets angular to terete, glabrous or sparsely hairy.",
					"Phyllodes narrowly elliptic to linear, 4-12 cm long, 3-15 mm wide, acute to acuminate, thin, green, glabrous; longitudinal nerves numerous, close, parallel; marginal nerve distinct.",
					"Inflorescences simple, 1 or 2 per axil; peduncles 5-15 mm long, glabrous; heads globular, 20-30-flowered, golden.",
				],
				compiler: "B.R. Maslin",
				modified_on: "2023",
			},
		],
		has_distribution: true,
		distribution_ibra: "Avon Wheatbelt, Jarrah Forest, Swan Coastal Plain",
		distribution_ibra_sub: "Dandaragan Plateau, Jarrah Forest, Perth",
		distribution_imcra: "Central West Coast",
		distribution_lga:
			"Chittering, Gingin, Mundaring, Perth, Swan, Wanneroo",
		has_key: false,
		has_management_notes: false,
		has_nuytsia_articles: false,
		has_taxlit_data: true,
		taxlit: [
			{
				authors: "Maslin, B.R.",
				published_on: "1986",
				title: "Studies in the genus Acacia (Mimosaceae) - A revision of the Racemosae group",
				publisher: "Nuytsia",
				place: "Perth",
			},
		],
		max_zoom: 18,
	};

	return (
		<main id="main-content" className="col">
			{entry && (
				<>
					{/* Non-current name warning */}
					{!entry.is_current && (
						<Alert className="mb-5 border-yellow-400 bg-yellow-50">
							<div className="flex items-start gap-3">
								<i className="fa-duotone fa-square-exclamation fa-fw fa-2x text-yellow-600"></i>
								<AlertDescription className="text-yellow-800">
									This name is not current.{" "}
									<a
										href={`/search/current/${entry.id}`}
										className="text-yellow-900 underline hover:no-underline"
									>
										Find out more information on related
										names
									</a>
									.
								</AlertDescription>
							</div>
						</Alert>
					)}

					{/* Main content row */}
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
						{/* Left column - Metadata */}
						<div
							className={
								entry.has_brief
									? "lg:col-span-1"
									: "lg:col-span-2"
							}
						>
							<dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
								{/* Reference */}
								{entry.has_reference && (
									<>
										<dt className="font-medium text-gray-900 sm:col-span-1">
											Reference
										</dt>
										<dd className="text-gray-700 sm:col-span-1 mb-1">
											{entry.has_editor &&
												entry.editor &&
												`${entry.editor}, `}
											{entry.reference}
										</dd>
									</>
								)}

								{/* Conservation Code - only for species or lower */}
								{entry.is_species_or_lower && (
									<>
										<dt className="font-medium text-gray-900 sm:col-span-1">
											Conservation Code
										</dt>
										<dd className="text-gray-700 sm:col-span-1 mb-1">
											<a
												href="/help/conservation-codes"
												className="text-blue-600 hover:text-blue-800 underline"
												title={`Find out more about ${
													entry.has_conservation_code
														? `conservation code ${entry.conservation_code}`
														: "our conservation codes"
												}`}
											>
												{entry.conservation_code_long}
											</a>
											{entry.is_threatened_code && (
												<div className="text-gray-500 text-sm mt-1">
													A taxon name retains its
													'Threatened' status until a
													new name has been officially
													endorsed and appears in the
													Gazettal Notice.
												</div>
											)}
										</dd>

										{/* Naturalised Status */}
										<dt className="font-medium text-gray-900 sm:col-span-1">
											Naturalised Status
										</dt>
										<dd className="text-gray-700 sm:col-span-1 mb-1">
											{entry.is_alien && (
												<>
													<i
														className="fa-solid fa-star mr-1"
														title="Alien to Western Australia"
													></i>
													Alien to Western Australia
												</>
											)}
											{entry.is_naturalised_mixed && (
												<>
													<i
														className="fa-duotone fa-star-half mr-1"
														title="Mixed Naturalised Status in Western Australia"
													></i>
													Mixed (Native in Part of
													Range, Naturalised
													Elsewhere)
												</>
											)}
											{entry.is_naturalised_uncertain &&
												"Uncertain"}
											{entry.is_native &&
												"Native to Western Australia"}
										</dd>
									</>
								)}

								{/* Name Status */}
								<dt className="font-medium text-gray-900 sm:col-span-1">
									Name Status
								</dt>
								<dd className="text-gray-700 sm:col-span-1 mb-1">
									<a
										href={`/search/current/${entry.id}`}
										className="text-blue-600 hover:text-blue-800 underline"
									>
										{entry.is_current
											? "Current"
											: "Not Current"}
									</a>
								</dd>
							</dl>
						</div>

						{/* Right column - Brief description */}
						{entry.has_brief && (
							<div className="lg:col-span-1">
								<div className="bg-gray-50 p-4 rounded-lg">
									<p className="text-gray-800 leading-relaxed">
										{entry.brief_description}
									</p>
									{entry.has_updated_by &&
										entry.updated_by &&
										entry.updated_on && (
											<footer className="text-sm text-gray-600 mt-3 border-t border-gray-200 pt-2">
												{entry.updated_by}, Descriptive
												Catalogue, {entry.updated_on}
											</footer>
										)}
								</div>
							</div>
						)}
					</div>

					{/* Distribution map and photos row */}
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
						{/* Distribution Map */}
						<div className="lg:col-span-1">
							<div
								id="distribution-map"
								className="h-64 sm:h-80 lg:h-96 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center"
							>
								<div className="text-center text-gray-500">
									<i className="fa-solid fa-map fa-2x mb-2"></i>
									<p>Distribution Map</p>
									<p className="text-sm">
										(Interactive map would load here)
									</p>
								</div>
							</div>
						</div>

						{/* Photos */}
						{entry.has_photo && entry.photo_figures && (
							<div className="lg:col-span-1">
								{entry.photo_figures.map((photo, index) => (
									<figure
										key={index}
										className={`mb-4 ${
											photo.first ? "lg:mt-0" : "mt-3"
										}`}
									>
										<img
											src={photo.src}
											className="w-full h-auto rounded-lg shadow-sm border border-gray-200"
											title={photo.title}
											alt="Species image"
										/>
									</figure>
								))}
							</div>
						)}
					</div>

					{/* Scientific Description */}
					{entry.has_scientific && entry.scientific_descriptions && (
						<div className="mb-8">
							{entry.scientific_descriptions.map(
								(desc, index) => (
									<div
										key={index}
										className="bg-white border border-gray-200 rounded-lg p-6"
									>
										<h2 className="text-2xl font-semibold text-gray-900 mb-4">
											Scientific Description
										</h2>
										{desc.content.map(
											(paragraph, pIndex) => (
												<p
													key={pIndex}
													className="text-gray-700 leading-relaxed mb-3 last:mb-0"
												>
													{paragraph}
												</p>
											)
										)}
										{desc.compiler && desc.modified_on && (
											<footer className="text-sm text-gray-600 mt-4 border-t border-gray-200 pt-3">
												{desc.compiler},{" "}
												{desc.modified_on}
											</footer>
										)}
									</div>
								)
							)}
						</div>
					)}

					{/* Distribution */}
					{entry.has_distribution && (
						<div id="distribution" className="mb-8">
							<h2 className="text-2xl font-semibold text-gray-900 mb-4">
								Distribution
							</h2>
							<dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-3 bg-gray-50 p-6 rounded-lg">
								{entry.distribution_ibra && (
									<>
										<dt className="font-medium text-gray-900">
											IBRA Regions
										</dt>
										<dd className="text-gray-700 sm:col-span-1 lg:col-span-2 mb-1">
											{entry.distribution_ibra}
										</dd>
									</>
								)}
								{entry.distribution_ibra_sub && (
									<>
										<dt className="font-medium text-gray-900">
											IBRA Subregions
										</dt>
										<dd className="text-gray-700 sm:col-span-1 lg:col-span-2 mb-1">
											{entry.distribution_ibra_sub}
										</dd>
									</>
								)}
								{entry.distribution_imcra && (
									<>
										<dt className="font-medium text-gray-900">
											IMCRA Regions
										</dt>
										<dd className="text-gray-700 sm:col-span-1 lg:col-span-2 mb-1">
											{entry.distribution_imcra}
										</dd>
									</>
								)}
								{entry.distribution_lga && (
									<>
										<dt className="font-medium text-gray-900">
											Local Government Areas (LGAs)
										</dt>
										<dd className="text-gray-700 sm:col-span-1 lg:col-span-2">
											{entry.distribution_lga}
										</dd>
									</>
								)}
							</dl>
						</div>
					)}

					{/* Keys */}
					{entry.has_key && (
						<div className="mb-8">
							<h2 className="text-2xl font-semibold text-gray-900 mb-4">
								Keys
							</h2>
							<div className="bg-gray-50 p-6 rounded-lg">
								<p className="text-gray-600">
									Key information would be displayed here
								</p>
							</div>
						</div>
					)}

					{/* Management Notes */}
					{entry.has_management_notes && entry.management_notes && (
						<div className="mb-8">
							{entry.management_notes.map((note, index) => (
								<div
									key={index}
									className="bg-white border border-gray-200 rounded-lg p-6"
								>
									<h2 className="text-2xl font-semibold text-gray-900 mb-4">
										Management Notes (for the{" "}
										<a
											className="text-gray-900 underline hover:no-underline"
											href="/projects/swanweeds/"
										>
											Swan NRM Region
										</a>
										)
									</h2>
									{note.content.map((paragraph, pIndex) => (
										<p
											key={pIndex}
											className="text-gray-700 leading-relaxed mb-3 last:mb-0"
										>
											{paragraph}
										</p>
									))}
									{note.compiler && note.modified_on && (
										<footer className="text-sm text-gray-600 mt-4 border-t border-gray-200 pt-3">
											{note.compiler}, {note.modified_on}
											<br />
											<a
												href="/projects/swanweeds/"
												className="text-blue-600 hover:text-blue-800 underline"
											>
												Project information and
												acknowledgements
											</a>
										</footer>
									)}
								</div>
							))}
						</div>
					)}

					{/* Nuytsia Journal Articles */}
					{entry.has_nuytsia_articles && entry.nuytsia_articles && (
						<div className="mb-8">
							<h2 className="text-2xl font-semibold text-gray-900 mb-4">
								<em>Nuytsia</em> Journal Articles
							</h2>
							<div id="nuytsia" className="space-y-4">
								{entry.nuytsia_articles.map(
									(article, index) => (
										<div
											key={index}
											className="bg-gray-50 p-4 rounded-lg"
										>
											<h3 className="font-medium text-gray-900 mb-2">
												{article.title}
											</h3>
											<p className="text-gray-700 text-sm">
												{article.authors} (
												{article.year}).{" "}
												<em>Nuytsia</em>{" "}
												{article.volume}:{" "}
												{article.pages}
											</p>
										</div>
									)
								)}
							</div>
						</div>
					)}

					{/* Taxonomic Literature */}
					{entry.has_taxlit_data && entry.taxlit && (
						<div className="mb-8">
							<h2 className="text-2xl font-semibold text-gray-900 mb-4">
								Taxonomic Literature
							</h2>
							<ul className="space-y-3">
								{entry.taxlit.map((lit, index) => (
									<li
										key={index}
										className="flex items-start gap-3"
									>
										<i className="fa fa-angle-double-right text-blue-600 mt-1 flex-shrink-0"></i>
										<span className="text-gray-700">
											{lit.authors} {lit.published_on}.{" "}
											{lit.title}.
											{lit.publisher &&
												` ${lit.publisher}.`}
											{lit.place && ` ${lit.place}.`}
										</span>
									</li>
								))}
							</ul>
						</div>
					)}
				</>
			)}
		</main>
	);
};

export default BrowseProfile;
