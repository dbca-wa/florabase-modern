import { useParams, Link } from "react-router";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { ScientificName } from "@/shared/components/ScientificName";
import { scientificNameText } from "@/shared/utils";
import { useTaxonProfile } from "@/features/taxa";
import type { ConservationCode } from "@/shared/types";

const CONSERVATION_CODE_LABELS: Record<
	Exclude<ConservationCode, null>,
	string
> = {
	T: "Threatened",
	P1: "Priority One - Poorly Known",
	P2: "Priority Two - Poorly Known",
	P3: "Priority Three - Poorly Known",
	P4: "Priority Four - Rare",
	X: "Presumed Extinct",
};

const BrowseProfile = () => {
	const { id } = useParams<{ id: string }>();
	const { data: profile, isPending, isError, error } = useTaxonProfile(id);

	if (isPending) {
		return (
			<main id="main-content" className="col">
				<p className="text-gray-600 py-8" role="status">
					Loading profile…
				</p>
			</main>
		);
	}

	if (isError) {
		return (
			<main id="main-content" className="col">
				<Alert className="border-red-300 bg-red-50">
					<AlertDescription className="text-red-800">
						{error.message || "Something went wrong loading this profile."}
					</AlertDescription>
				</Alert>
			</main>
		);
	}

	const { name, description, distribution } = profile;
	const isSpeciesOrLower =
		name.rank === "species" || name.rank === "infraspecies";
	const label = scientificNameText(name);

	return (
		<main id="main-content" className="col">
			{/* Non-current name warning */}
			{!name.is_current && (
				<Alert className="mb-5 border-yellow-400 bg-yellow-50">
					<div className="flex items-start gap-3">
						<i className="fa-duotone fa-square-exclamation fa-fw fa-2x text-yellow-600"></i>
						<AlertDescription className="text-yellow-800">
							This name is not current.{" "}
							<Link
								to={`/search/current/${name.id}`}
								className="text-yellow-900 underline hover:no-underline"
							>
								Find out more information on related names
							</Link>
							.
						</AlertDescription>
					</div>
				</Alert>
			)}

			<h1 className="text-3xl font-semibold text-gray-900 mb-6">
				<ScientificName name={name} />
			</h1>

			{/* Main content row */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
				{/* Left column - Metadata */}
				<div
					className={
						description?.body ? "lg:col-span-1" : "lg:col-span-2"
					}
				>
					<dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
						{/* Conservation Code - only for species or lower */}
						{isSpeciesOrLower && (
							<>
								<dt className="font-medium text-gray-900 sm:col-span-1">
									Conservation Code
								</dt>
								<dd className="text-gray-700 sm:col-span-1 mb-1">
									<Link
										to="/help/conservation-codes"
										className="text-blue-600 hover:text-blue-800 underline"
										title={
											name.conservation_code
												? `Find out more about conservation code ${name.conservation_code}`
												: "Find out more about our conservation codes"
										}
									>
										{name.conservation_code
											? CONSERVATION_CODE_LABELS[
													name.conservation_code
											  ]
											: "Not assigned"}
									</Link>
								</dd>

								<dt className="font-medium text-gray-900 sm:col-span-1">
									Naturalised Status
								</dt>
								<dd className="text-gray-700 sm:col-span-1 mb-1">
									{name.is_naturalised ? (
										<>
											<i
												className="fa-solid fa-star mr-1"
												title="Naturalised in Western Australia"
											></i>
											Naturalised in Western Australia
										</>
									) : (
										"Native to Western Australia"
									)}
								</dd>
							</>
						)}

						<dt className="font-medium text-gray-900 sm:col-span-1">
							Name Status
						</dt>
						<dd className="text-gray-700 sm:col-span-1 mb-1">
							<Link
								to={`/search/current/${name.id}`}
								className="text-blue-600 hover:text-blue-800 underline"
							>
								{name.is_current ? "Current" : "Not Current"}
							</Link>
						</dd>
					</dl>
				</div>

				{/* Right column - Brief description */}
				{description?.body && (
					<div className="lg:col-span-1">
						<div className="bg-gray-50 p-4 rounded-lg">
							<p className="text-gray-800 leading-relaxed">
								{description.body}
							</p>
						</div>
					</div>
				)}
			</div>

			{/* Distribution map and photos row */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
				{name.has_map && (
					<div className="lg:col-span-1">
						<div
							id="distribution-map"
							className="h-64 sm:h-80 lg:h-96 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center"
						>
							<div className="text-center text-gray-500">
								<i className="fa-solid fa-map fa-2x mb-2"></i>
								<p>Distribution Map</p>
							</div>
						</div>
					</div>
				)}

				{name.has_photo && (
					<div className="lg:col-span-1">
						<Link
							to={`/browse/image/${name.id}`}
							className="block h-64 sm:h-80 lg:h-96 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
							title={`View photos for ${label}`}
						>
							<span className="text-center">
								<i className="fa-solid fa-camera fa-2x mb-2 block"></i>
								<span>View photographs</span>
							</span>
						</Link>
					</div>
				)}
			</div>

			{/* Scientific Description */}
			{description && (
				<div className="mb-8">
					<div className="bg-white border border-gray-200 rounded-lg p-6">
						<h2 className="text-2xl font-semibold text-gray-900 mb-4">
							Scientific Description
						</h2>
						<dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
							{description.habit && (
								<>
									<dt className="font-medium text-gray-900">
										Habit
									</dt>
									<dd className="text-gray-700 mb-1">
										{description.habit}
									</dd>
								</>
							)}
							{description.height && (
								<>
									<dt className="font-medium text-gray-900">
										Height
									</dt>
									<dd className="text-gray-700 mb-1">
										{description.height}
									</dd>
								</>
							)}
							{description.flower_colour && (
								<>
									<dt className="font-medium text-gray-900">
										Flower Colour
									</dt>
									<dd className="text-gray-700 mb-1">
										{description.flower_colour}
									</dd>
								</>
							)}
							{description.phenology && (
								<>
									<dt className="font-medium text-gray-900">
										Phenology
									</dt>
									<dd className="text-gray-700 mb-1">
										{description.phenology}
									</dd>
								</>
							)}
							{description.habitat && (
								<>
									<dt className="font-medium text-gray-900">
										Habitat
									</dt>
									<dd className="text-gray-700 mb-1">
										{description.habitat}
									</dd>
								</>
							)}
							{description.soil_type && (
								<>
									<dt className="font-medium text-gray-900">
										Soil Type
									</dt>
									<dd className="text-gray-700 mb-1">
										{description.soil_type}
									</dd>
								</>
							)}
						</dl>
					</div>
				</div>
			)}

			{/* Distribution */}
			{distribution.length > 0 && (
				<div id="distribution" className="mb-8">
					<h2 className="text-2xl font-semibold text-gray-900 mb-4">
						Distribution
					</h2>
					<dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-3 bg-gray-50 p-6 rounded-lg">
						<dt className="font-medium text-gray-900">
							IBRA Regions
						</dt>
						<dd className="text-gray-700 sm:col-span-1 lg:col-span-2 mb-1">
							{distribution
								.map((area) => area.area_name)
								.join(", ")}
						</dd>
					</dl>
				</div>
			)}

			{/* Keys */}
			{name.has_key && (
				<div className="mb-8">
					<h2 className="text-2xl font-semibold text-gray-900 mb-4">
						Keys
					</h2>
					<div className="bg-gray-50 p-6 rounded-lg">
						<Link
							to={`/keys/${name.id}`}
							className="text-blue-600 hover:text-blue-800 underline"
						>
							Identification key for {label}
						</Link>
					</div>
				</div>
			)}
		</main>
	);
};

export default BrowseProfile;
