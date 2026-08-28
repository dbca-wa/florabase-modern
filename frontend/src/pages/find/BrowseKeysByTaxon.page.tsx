import { useParams, useNavigate } from "react-router";
import { useKeysByTaxon } from "@/features/keys";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardFooter,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

const BrowseKeysByTaxonPage = () => {
	const { taxon } = useParams<{ taxon?: string }>();
	const navigate = useNavigate();
	const { data: keys, isLoading, isError } = useKeysByTaxon(taxon);

	const displayName = taxon
		? taxon.charAt(0).toUpperCase() + taxon.slice(1)
		: "";

	if (isLoading) {
		return (
			<div className="container mx-auto px-4 py-6">
				<main id="main-content" className="space-y-8">
					<div className="text-center py-5">
						<p>Loading identification keys...</p>
					</div>
				</main>
			</div>
		);
	}

	if (isError) {
		return (
			<div className="container mx-auto px-4 py-6">
				<main id="main-content" className="space-y-8">
					<div className="text-center py-5">
						<h2 className="text-xl font-semibold">
							Unable to load keys
						</h2>
						<p className="text-gray-600 mb-4">
							Please try again later.
						</p>
						<Button onClick={() => navigate("/keys")}>
							Return to Interactive Keys
						</Button>
					</div>
				</main>
			</div>
		);
	}

	const hasKeys = (keys ?? []).length > 0;

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div className="space-y-2">
					<h1 className="text-3xl font-bold">
						Interactive Keys{displayName ? ` for ${displayName}` : ""}
					</h1>
					<p className="text-gray-600">
						Browse available identification keys
						{displayName ? ` for ${displayName}` : ""}.
					</p>
				</div>

				{hasKeys ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-5">
						{keys!.map((key) => (
							<Card key={key.id} className="mb-3 flex flex-col">
								<CardHeader>
									<CardTitle className="text-lg">
										{key.title}
									</CardTitle>
								</CardHeader>
								<CardContent className="flex-grow">
									{key.description && (
										<p className="text-sm text-gray-600 mb-3">
											{key.description}
										</p>
									)}
								</CardContent>
								<CardFooter>
									<Button
										onClick={() => navigate(`/keys/wagenera`)}
										className="w-full min-h-[44px] touch-manipulation"
									>
										Run Key
									</Button>
								</CardFooter>
							</Card>
						))}
					</div>
				) : (
					<div className="text-center py-8">
						<p className="text-gray-600 mb-4">
							No interactive keys are currently available
							{displayName ? ` for ${displayName}` : ""}.
						</p>
						<Button onClick={() => navigate("/keys")}>
							Browse All Keys
						</Button>
					</div>
				)}

				<Alert className="alert-info">
					<div className="flex items-start gap-3">
						<div className="flex-1">
							<h2 className="text-lg font-semibold mb-2">
								How to Get Started
							</h2>
							<AlertDescription>
								<Button
									variant="link"
									onClick={() => navigate("/help/keys")}
									className="p-0 h-auto text-blue-600 underline touch-manipulation"
								>
									Check the system requirements
								</Button>{" "}
								to use interactive keys.
							</AlertDescription>
						</div>
					</div>
				</Alert>

				<div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
					<Button
						variant="outline"
						onClick={() => navigate("/keys")}
						className="min-h-[44px] touch-manipulation"
					>
						All Interactive Keys
					</Button>
					<Button
						variant="outline"
						onClick={() => navigate("/search/advanced")}
						className="min-h-[44px] touch-manipulation"
					>
						Advanced Search
					</Button>
					<Button
						variant="outline"
						onClick={() => navigate("/browse/family")}
						className="min-h-[44px] touch-manipulation"
					>
						Browse by Family
					</Button>
				</div>
			</main>
		</div>
	);
};

export default BrowseKeysByTaxonPage;
