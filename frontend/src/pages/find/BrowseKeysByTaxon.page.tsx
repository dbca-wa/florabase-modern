import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardFooter,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

interface TaxonomicKey {
	id: number;
	title: string;
	compiler: string;
	link: string;
	description?: string;
	taxonLevel?: string;
	lastUpdated?: string;
}

interface TaxonData {
	id: string;
	name: string;
	level: string;
	has_keys: boolean;
	keys: TaxonomicKey[];
}

const BrowseKeysByTaxonPage = () => {
	const { taxon } = useParams<{ taxon?: string }>();
	const navigate = useNavigate();
	const [taxonData, setTaxonData] = useState<TaxonData | null>(null);
	const [loading, setLoading] = useState(true);
	const [hasLastSearch, setHasLastSearch] = useState(false);
	const [lastSearchUrl, setLastSearchUrl] = useState("");

	useEffect(() => {
		// Mock data - in real app this would be an API call
		const mockTaxonData: TaxonData = {
			id: taxon || "eucalyptus",
			name: taxon
				? taxon.charAt(0).toUpperCase() + taxon.slice(1)
				: "Eucalyptus",
			level: "genus",
			has_keys: true,
			keys: [
				{
					id: 1,
					title: "Key to Eucalyptus Species of Western Australia",
					compiler: "Compiled by K.R. Thiele & M.D. Barrett",
					link: "/keys/eucalyptus-wa",
					description:
						"Interactive key to identify eucalyptus species found in Western Australia using leaf, bark, bud, flower and fruit characteristics.",
					taxonLevel: "species",
					lastUpdated: "2024-01-15",
				},
				{
					id: 2,
					title: "Key to Eucalyptus Subgenera",
					compiler: "Compiled by I.J. Brooker & D.A. Kleinig",
					link: "/keys/eucalyptus-subgenera",
					description:
						"Key to the major subgenera of Eucalyptus based on morphological characteristics.",
					taxonLevel: "subgenus",
					lastUpdated: "2023-12-10",
				},
				{
					id: 3,
					title: "Key to Eucalyptus Series (Subgenus Symphyomyrtus)",
					compiler: "Compiled by M.I.H. Brooker & A.V. Slee",
					link: "/keys/eucalyptus-series",
					description:
						"Detailed key to series within Eucalyptus subgenus Symphyomyrtus.",
					taxonLevel: "series",
					lastUpdated: "2023-11-22",
				},
			],
		};

		// Check for last search (mock)
		const lastSearch = localStorage.getItem("lastFloraSearch");
		if (lastSearch) {
			setHasLastSearch(true);
			setLastSearchUrl(lastSearch);
		}

		// Simulate loading
		setTimeout(() => {
			setTaxonData(mockTaxonData);
			setLoading(false);
		}, 500);
	}, [taxon]);

	if (loading) {
		return (
			<div className="container mx-auto px-4 py-6">
				<main id="main-content" className="space-y-8">
					<div className="text-center py-5">
						<p>Loading taxonomic keys...</p>
					</div>
				</main>
			</div>
		);
	}

	if (!taxonData) {
		return (
			<div className="container mx-auto px-4 py-6">
				<main id="main-content" className="space-y-8">
					<div className="text-center py-5">
						<h2>Taxon Not Found</h2>
						<p>The requested taxonomic group could not be found.</p>
						<Button onClick={() => navigate("/keys")}>
							Return to Interactive Keys
						</Button>
					</div>
				</main>
			</div>
		);
	}

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				{/* Page Title */}
				<div className="space-y-2">
					<h1 className="text-3xl font-bold">
						Interactive Keys for {taxonData.name}
					</h1>
					<p className="text-gray-600">
						Browse available identification keys for{" "}
						{taxonData.name} ({taxonData.level})
					</p>
				</div>

				{/* Keys List */}
				{taxonData.has_keys ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-5">
						{taxonData.keys.map((key) => (
							<Card key={key.id} className="mb-3 flex flex-col">
								<CardHeader>
									<CardTitle className="h4 text-lg">
										{key.title}
									</CardTitle>
								</CardHeader>
								<CardContent className="flex-grow">
									<p className="text-gray-700 mb-2">
										{key.compiler}
									</p>
									{key.description && (
										<p className="text-sm text-gray-600 mb-3">
											{key.description}
										</p>
									)}
									{key.lastUpdated && (
										<p className="text-xs text-gray-500">
											Last updated: {key.lastUpdated}
										</p>
									)}
								</CardContent>
								<CardFooter>
									<Button
										asChild
										className="w-full min-h-[44px] touch-manipulation"
									>
										<a
											href={key.link}
											target="_blank"
											rel="noopener noreferrer"
										>
											Run Key
										</a>
									</Button>
								</CardFooter>
							</Card>
						))}
					</div>
				) : (
					<div className="text-center py-8">
						<p className="text-gray-600 mb-4">
							No interactive keys are currently available for{" "}
							{taxonData.name}.
						</p>
						<Button onClick={() => navigate("/keys")}>
							Browse All Keys
						</Button>
					</div>
				)}

				{/* System Requirements Alert */}
				<Alert className="alert-info">
					<div className="flex items-start gap-3">
						<i className="fa-duotone fa-square-info fa-fw fa-2x text-blue-500 mt-1"></i>
						<div className="flex-1">
							<h2 className="text-lg font-semibold mb-2">
								How to Get Started
							</h2>
							<AlertDescription>
								<strong>
									<Button
										variant="link"
										onClick={() => navigate("/help/keys")}
										className="p-0 h-auto text-blue-600 underline touch-manipulation"
									>
										Check the system requirements and
										install
									</Button>
								</strong>{" "}
								the required software to use interactive keys.
							</AlertDescription>
						</div>
					</div>
				</Alert>

				{/* Back to Last Search */}
				{hasLastSearch && (
					<div className="d-print-none mt-3">
						<Button
							variant="secondary"
							asChild
							className="w-full min-h-[44px] touch-manipulation"
						>
							<a href={lastSearchUrl}>
								<strong>Return to Last Search</strong>
							</a>
						</Button>
					</div>
				)}

				{/* Navigation Links */}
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
