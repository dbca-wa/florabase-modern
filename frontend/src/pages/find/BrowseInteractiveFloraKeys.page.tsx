import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

// Mock data for interactive keys
const mockKeys = [
	{
		id: 1,
		title: "Key to Families of Western Australian Flora",
		description:
			"A comprehensive key to identify plant families found in Western Australia",
		steps: 156,
		taxa: 245,
		lastUpdated: "2024-01-15",
		difficulty: "Intermediate",
		category: "Families",
	},
	{
		id: 2,
		title: "Key to Eucalyptus Species",
		description:
			"Identify eucalyptus species using leaf, bark, and flower characteristics",
		steps: 89,
		taxa: 156,
		lastUpdated: "2024-01-10",
		difficulty: "Advanced",
		category: "Genera",
	},
	{
		id: 3,
		title: "Key to Acacia Species (Phyllodes)",
		description:
			"Identify acacia species with phyllodes (flattened leaf stalks)",
		steps: 67,
		taxa: 89,
		lastUpdated: "2024-01-08",
		difficulty: "Intermediate",
		category: "Genera",
	},
	{
		id: 4,
		title: "Key to Banksia Species",
		description: "Comprehensive key to Western Australian banksia species",
		steps: 45,
		taxa: 67,
		lastUpdated: "2024-01-05",
		difficulty: "Beginner",
		category: "Genera",
	},
	{
		id: 5,
		title: "Key to Grevillea Species",
		description:
			"Identify grevillea species using flower and leaf characteristics",
		steps: 78,
		taxa: 123,
		lastUpdated: "2024-01-03",
		difficulty: "Intermediate",
		category: "Genera",
	},
	{
		id: 6,
		title: "Key to Orchid Genera",
		description: "Identify orchid genera found in Western Australia",
		steps: 34,
		taxa: 45,
		lastUpdated: "2023-12-28",
		difficulty: "Advanced",
		category: "Families",
	},
];

const getDifficultyColor = (difficulty: string) => {
	switch (difficulty) {
		case "Beginner":
			return "bg-green-100 text-green-800";
		case "Intermediate":
			return "bg-yellow-100 text-yellow-800";
		case "Advanced":
			return "bg-red-100 text-red-800";
		default:
			return "bg-gray-100 text-gray-800";
	}
};

const KeyCard = ({ keyData }: { keyData: (typeof mockKeys)[0] }) => {
	const navigate = useNavigate();

	return (
		<Card className="h-full hover:shadow-md transition-shadow">
			<CardHeader>
				<div className="flex flex-wrap items-start justify-between gap-2 mb-2">
					<Badge variant="outline" className="text-xs">
						{keyData.category}
					</Badge>
					<Badge
						className={cn(
							"text-xs",
							getDifficultyColor(keyData.difficulty)
						)}
					>
						{keyData.difficulty}
					</Badge>
				</div>
				<CardTitle className="text-lg leading-tight">
					{keyData.title}
				</CardTitle>
			</CardHeader>
			<CardContent>
				<p className="text-gray-600 mb-4 text-sm leading-relaxed">
					{keyData.description}
				</p>

				<div className="grid grid-cols-2 gap-4 mb-4 text-sm">
					<div>
						<span className="font-medium text-gray-700">
							Steps:
						</span>
						<span className="ml-1 text-gray-600">
							{keyData.steps}
						</span>
					</div>
					<div>
						<span className="font-medium text-gray-700">Taxa:</span>
						<span className="ml-1 text-gray-600">
							{keyData.taxa}
						</span>
					</div>
				</div>

				<div className="flex flex-col gap-3">
					<Button
						onClick={() => navigate(`/keys/${keyData.id}`)}
						className="w-full min-h-[44px] touch-manipulation"
					>
						Start Key
					</Button>

					<p className="text-xs text-gray-500 text-center">
						Updated: {keyData.lastUpdated}
					</p>
				</div>
			</CardContent>
		</Card>
	);
};

const FilterSection = ({
	filters,
	onFilterChange,
}: {
	filters: { category: string; difficulty: string; search: string };
	onFilterChange: (key: string, value: string) => void;
}) => {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-lg">Filter Keys</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4">
				<div>
					<label
						htmlFor="search"
						className="block text-sm font-medium text-gray-700 mb-2"
					>
						Search Keys
					</label>
					<Input
						id="search"
						type="search"
						placeholder="Search by title or description..."
						value={filters.search}
						onChange={(e) =>
							onFilterChange("search", e.target.value)
						}
						className="min-h-[44px] touch-manipulation"
					/>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Category
					</label>
					<div className="space-y-2">
						{["All", "Families", "Genera"].map((category) => (
							<Button
								key={category}
								variant={
									filters.category === category
										? "default"
										: "outline"
								}
								onClick={() =>
									onFilterChange("category", category)
								}
								className="w-full justify-start min-h-[44px] touch-manipulation"
							>
								{category}
							</Button>
						))}
					</div>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Difficulty
					</label>
					<div className="space-y-2">
						{["All", "Beginner", "Intermediate", "Advanced"].map(
							(difficulty) => (
								<Button
									key={difficulty}
									variant={
										filters.difficulty === difficulty
											? "default"
											: "outline"
									}
									onClick={() =>
										onFilterChange("difficulty", difficulty)
									}
									className="w-full justify-start min-h-[44px] touch-manipulation"
								>
									{difficulty}
								</Button>
							)
						)}
					</div>
				</div>
			</CardContent>
		</Card>
	);
};

const BrowseInteractiveFloraKeysPage = () => {
	const [filters, setFilters] = useState({
		category: "All",
		difficulty: "All",
		search: "",
	});

	const handleFilterChange = (key: string, value: string) => {
		setFilters((prev) => ({ ...prev, [key]: value }));
	};

	// Filter keys based on current filters
	const filteredKeys = mockKeys.filter((key) => {
		const matchesCategory =
			filters.category === "All" || key.category === filters.category;
		const matchesDifficulty =
			filters.difficulty === "All" ||
			key.difficulty === filters.difficulty;
		const matchesSearch =
			filters.search === "" ||
			key.title.toLowerCase().includes(filters.search.toLowerCase()) ||
			key.description
				.toLowerCase()
				.includes(filters.search.toLowerCase());

		return matchesCategory && matchesDifficulty && matchesSearch;
	});

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				{/* Introduction */}
				<div>
					<p className="text-lg font-light leading-relaxed">
						Interactive identification keys help you identify
						Western Australian plants by guiding you through a
						series of questions about plant characteristics. Choose
						a key below to begin the identification process.
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content - Keys grid */}
					<div className="lg:col-span-3">
						{filteredKeys.length > 0 ? (
							<div
								className={cn(
									"grid grid-cols-1 gap-6", // Mobile: 1 column
									"md:grid-cols-2", // Tablet: 2 columns
									"xl:grid-cols-2" // Desktop: 2 columns (in 3-col layout)
								)}
							>
								{filteredKeys.map((key) => (
									<KeyCard key={key.id} keyData={key} />
								))}
							</div>
						) : (
							<Card>
								<CardContent className="text-center py-12">
									<p className="text-gray-500 text-lg mb-4">
										No keys found matching your filters.
									</p>
									<Button
										variant="outline"
										onClick={() =>
											setFilters({
												category: "All",
												difficulty: "All",
												search: "",
											})
										}
										className="min-h-[44px] touch-manipulation"
									>
										Clear Filters
									</Button>
								</CardContent>
							</Card>
						)}
					</div>

					{/* Sidebar - Filters */}
					<div className="lg:col-span-1">
						<FilterSection
							filters={filters}
							onFilterChange={handleFilterChange}
						/>
					</div>
				</div>

				{/* Help Section */}
				<Card className="bg-blue-50">
					<CardHeader>
						<CardTitle>How to Use Interactive Keys</CardTitle>
					</CardHeader>
					<CardContent>
						<div
							className={cn(
								"grid grid-cols-1 gap-4", // Mobile: 1 column
								"md:grid-cols-2" // Desktop: 2 columns
							)}
						>
							<div>
								<h4 className="font-semibold mb-2">
									Getting Started
								</h4>
								<ul className="text-sm text-gray-700 space-y-1">
									<li>
										• Choose a key that matches your plant
										type
									</li>
									<li>
										• Have your plant specimen ready for
										examination
									</li>
									<li>• Follow the step-by-step questions</li>
									<li>
										• Select the option that best describes
										your plant
									</li>
								</ul>
							</div>
							<div>
								<h4 className="font-semibold mb-2">
									Tips for Success
								</h4>
								<ul className="text-sm text-gray-700 space-y-1">
									<li>
										• Use a hand lens for small features
									</li>
									<li>
										• Examine multiple parts of the plant
									</li>
									<li>
										• Take notes as you progress through the
										key
									</li>
									<li>
										• Don't hesitate to start over if needed
									</li>
								</ul>
							</div>
						</div>
					</CardContent>
				</Card>
			</main>
		</div>
	);
};

export default BrowseInteractiveFloraKeysPage;
