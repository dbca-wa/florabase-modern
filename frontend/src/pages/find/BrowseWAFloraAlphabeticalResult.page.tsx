import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Input } from "@/shared/components/ui/input";

// Mock data for browse results
const mockFamilyData = {
	id: "proteaceae",
	name: "Proteaceae",
	commonName: "Protea Family",
	description:
		"A large family of flowering plants distributed in the Southern Hemisphere, particularly diverse in Australia and South Africa.",
	generaCount: 47,
	speciesCount: 1847,
};

const mockGenera = [
	{
		id: "banksia",
		name: "Banksia",
		author: "L.f.",
		speciesCount: 76,
		commonNames: ["Banksia", "Honeysuckle"],
		description:
			"Woody shrubs and trees with distinctive flower spikes and serrated leaves.",
		conservationStatus: null,
	},
	{
		id: "grevillea",
		name: "Grevillea",
		author: "R.Br.",
		speciesCount: 357,
		commonNames: ["Grevillea", "Spider Flower"],
		description:
			"Diverse genus with distinctive toothbrush-like flowers and variable leaf forms.",
		conservationStatus: null,
	},
	{
		id: "hakea",
		name: "Hakea",
		author: "Schrad.",
		speciesCount: 149,
		commonNames: ["Hakea", "Pincushion"],
		description:
			"Shrubs and small trees with needle-like or broad leaves and woody seed pods.",
		conservationStatus: null,
	},
	{
		id: "dryandra",
		name: "Dryandra",
		author: "R.Br.",
		speciesCount: 94,
		commonNames: ["Dryandra"],
		description:
			"Shrubs with deeply lobed leaves and distinctive flower heads, now included in Banksia.",
		conservationStatus: "Taxonomically revised",
	},
	{
		id: "acacia",
		name: "Acacia",
		author: "Mill.",
		speciesCount: 948,
		commonNames: ["Wattle", "Acacia"],
		description:
			"Large genus of shrubs and trees, many with phyllodes instead of true leaves.",
		conservationStatus: null,
	},
	{
		id: "callistemon",
		name: "Callistemon",
		author: "R.Br.",
		speciesCount: 34,
		commonNames: ["Bottlebrush"],
		description:
			"Shrubs and trees with distinctive cylindrical flower spikes resembling bottle brushes.",
		conservationStatus: null,
	},
];

const AlphabetNavigation = ({
	currentLetter,
	onLetterSelect,
}: {
	currentLetter: string;
	onLetterSelect: (letter: string) => void;
}) => {
	const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-lg">Browse by Letter</CardTitle>
			</CardHeader>
			<CardContent>
				<div
					className={cn(
						"grid grid-cols-6 gap-1", // Mobile: 6 columns
						"sm:grid-cols-8", // Tablet: 8 columns
						"lg:grid-cols-13" // Desktop: 13 columns
					)}
				>
					{alphabet.map((letter) => (
						<Button
							key={letter}
							variant={
								currentLetter === letter ? "default" : "outline"
							}
							onClick={() => onLetterSelect(letter)}
							className="min-h-[44px] min-w-[44px] touch-manipulation text-sm p-2"
						>
							{letter}
						</Button>
					))}
				</div>
			</CardContent>
		</Card>
	);
};

const GenusCard = ({ genus }: { genus: (typeof mockGenera)[0] }) => {
	const navigate = useNavigate();

	return (
		<Card className="hover:shadow-md transition-shadow">
			<CardContent className="p-4">
				<div className="flex flex-col space-y-3">
					<div className="flex items-start justify-between">
						<div className="flex-1">
							<h3 className="text-lg font-semibold text-gray-900">
								<em>{genus.name}</em> {genus.author}
							</h3>
							{genus.commonNames.length > 0 && (
								<p className="text-sm text-gray-600 mt-1">
									{genus.commonNames.join(", ")}
								</p>
							)}
						</div>
						<Badge variant="secondary" className="ml-2 shrink-0">
							{genus.speciesCount} species
						</Badge>
					</div>

					<p className="text-sm text-gray-700 leading-relaxed">
						{genus.description}
					</p>

					{genus.conservationStatus && (
						<Badge variant="outline" className="self-start text-xs">
							{genus.conservationStatus}
						</Badge>
					)}

					<div
						className={cn(
							"flex flex-col gap-2", // Mobile: stacked buttons
							"sm:flex-row" // Desktop: horizontal buttons
						)}
					>
						<Button
							onClick={() =>
								navigate(`/browse/genus/${genus.id}`)
							}
							className="min-h-[44px] touch-manipulation flex-1"
						>
							View Species
						</Button>
						<Button
							variant="outline"
							onClick={() => navigate(`/genus/${genus.id}/info`)}
							className="min-h-[44px] touch-manipulation flex-1"
						>
							Genus Info
						</Button>
					</div>
				</div>
			</CardContent>
		</Card>
	);
};

const SearchSection = ({
	searchTerm,
	onSearchChange,
}: {
	searchTerm: string;
	onSearchChange: (term: string) => void;
}) => {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-lg">Search Genera</CardTitle>
			</CardHeader>
			<CardContent>
				<Input
					type="search"
					placeholder="Search genus names..."
					value={searchTerm}
					onChange={(e) => onSearchChange(e.target.value)}
					className="min-h-[44px] touch-manipulation"
				/>
			</CardContent>
		</Card>
	);
};

const BrowseWAFloraAlphabeticalResultPage = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [currentLetter, setCurrentLetter] = useState("A");
	const [searchTerm, setSearchTerm] = useState("");
	const [filteredGenera, setFilteredGenera] = useState(mockGenera);

	// Filter genera based on search term and selected letter
	useEffect(() => {
		let filtered = mockGenera;

		// Filter by search term
		if (searchTerm) {
			filtered = filtered.filter(
				(genus) =>
					genus.name
						.toLowerCase()
						.includes(searchTerm.toLowerCase()) ||
					genus.commonNames.some((name) =>
						name.toLowerCase().includes(searchTerm.toLowerCase())
					)
			);
		} else {
			// Filter by letter if no search term
			filtered = filtered.filter(
				(genus) => genus.name.charAt(0).toUpperCase() === currentLetter
			);
		}

		setFilteredGenera(filtered);
	}, [searchTerm, currentLetter]);

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-6">
				{/* Breadcrumb Navigation */}
				<nav className="flex items-center space-x-2 text-sm">
					<Button
						variant="link"
						onClick={() => navigate("/browse/family")}
						className="p-0 h-auto text-blue-600 underline touch-manipulation"
					>
						Browse Families
					</Button>
					<span className="text-gray-400">›</span>
					<span className="text-gray-600">{mockFamilyData.name}</span>
				</nav>

				{/* Family Information */}
				<Card>
					<CardHeader>
						<CardTitle className="text-2xl">
							{mockFamilyData.name}
							<span className="block text-lg font-normal text-gray-600 mt-1">
								{mockFamilyData.commonName}
							</span>
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-gray-700 mb-4">
							{mockFamilyData.description}
						</p>
						<div className="flex flex-wrap gap-4 text-sm">
							<div className="flex items-center space-x-2">
								<span className="font-medium">Genera:</span>
								<Badge variant="outline">
									{mockFamilyData.generaCount}
								</Badge>
							</div>
							<div className="flex items-center space-x-2">
								<span className="font-medium">Species:</span>
								<Badge variant="outline">
									{mockFamilyData.speciesCount}
								</Badge>
							</div>
						</div>
					</CardContent>
				</Card>

				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content - Genera list */}
					<div className="lg:col-span-3">
						<div className="space-y-6">
							<div className="flex items-center justify-between">
								<h2 className="text-xl font-semibold">
									Genera{" "}
									{searchTerm
										? `matching "${searchTerm}"`
										: `starting with "${currentLetter}"`}
								</h2>
								<span className="text-sm text-gray-500">
									{filteredGenera.length} result
									{filteredGenera.length !== 1 ? "s" : ""}
								</span>
							</div>

							{filteredGenera.length > 0 ? (
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"md:grid-cols-2" // Desktop: 2 columns
									)}
								>
									{filteredGenera.map((genus) => (
										<GenusCard
											key={genus.id}
											genus={genus}
										/>
									))}
								</div>
							) : (
								<Card>
									<CardContent className="text-center py-12">
										<p className="text-gray-500 text-lg mb-4">
											{searchTerm
												? `No genera found matching "${searchTerm}"`
												: `No genera found starting with "${currentLetter}"`}
										</p>
										{searchTerm && (
											<Button
												variant="outline"
												onClick={() =>
													setSearchTerm("")
												}
												className="min-h-[44px] touch-manipulation"
											>
												Clear Search
											</Button>
										)}
									</CardContent>
								</Card>
							)}
						</div>
					</div>

					{/* Sidebar - Navigation and Search */}
					<div className="lg:col-span-1 space-y-6">
						<SearchSection
							searchTerm={searchTerm}
							onSearchChange={setSearchTerm}
						/>

						<AlphabetNavigation
							currentLetter={currentLetter}
							onLetterSelect={setCurrentLetter}
						/>
					</div>
				</div>
			</main>
		</div>
	);
};

export default BrowseWAFloraAlphabeticalResultPage;
