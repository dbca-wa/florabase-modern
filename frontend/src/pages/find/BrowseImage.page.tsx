import { useParams, Link } from "react-router";
import { Button } from "@/shared/components/ui/button";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { ScientificName } from "@/shared/components/ScientificName";
import { useName } from "@/features/taxa";

const BrowseImage = () => {
	const { id } = useParams<{ id: string }>();
	const { data: name, isPending, isError, error } = useName(id);

	return (
		<main id="main-content" className="col">
			<div className="max-w-6xl mx-auto px-4 py-6">
				{isPending && (
					<p className="text-gray-600 py-8" role="status">
						Loading…
					</p>
				)}

				{isError && (
					<Alert className="border-red-300 bg-red-50">
						<AlertDescription className="text-red-800">
							{error.message ||
								"Something went wrong loading this name."}
						</AlertDescription>
					</Alert>
				)}

				{name && (
					<>
						<div className="mb-6">
							<h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
								<ScientificName name={name} />
							</h1>
						</div>

						{/* An image catalogue is not yet part of the name
						    contract; show a placeholder when photos exist and a
						    clear message when they do not. */}
						{name.has_photo ? (
							<div className="mb-6">
								<div className="bg-gray-100 rounded-lg h-64 sm:h-96 flex items-center justify-center text-gray-500">
									<div className="text-center">
										<i className="fa-solid fa-image fa-2x mb-2"></i>
										<p>Photographs</p>
									</div>
								</div>
							</div>
						) : (
							<div className="text-center py-12">
								<div className="mb-6">
									<i className="fa-solid fa-image text-6xl text-gray-400 mb-4"></i>
									<h2 className="text-2xl font-semibold text-gray-900 mb-2">
										No Images Available
									</h2>
								</div>
								<p className="text-lg text-gray-600 mb-8">
									A photograph of <ScientificName name={name} />{" "}
									is currently unavailable.
								</p>
							</div>
						)}

						<div className="flex flex-col sm:flex-row gap-3 justify-center">
							<Button
								variant="default"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to={`/browse/profile/${name.id}`}>
									<i className="fa-solid fa-leaf fa-fw mr-2"></i>
									View Species Profile
								</Link>
							</Button>
							<Button
								variant="outline"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to="/search/advanced">
									<i className="fa-solid fa-search fa-fw mr-2"></i>
									Search Again
								</Link>
							</Button>
							<Button
								variant="outline"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to="/browse/family">
									<i className="fa-solid fa-list fa-fw mr-2"></i>
									Browse Flora
								</Link>
							</Button>
						</div>
					</>
				)}
			</div>
		</main>
	);
};

export default BrowseImage;
