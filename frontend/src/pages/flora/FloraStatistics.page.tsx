import { useState, useEffect } from "react";
import { cn } from "@/shared/utils";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/shared/components/ui/table";

// Mock statistics data - in production this would come from API
const mockStatistics = {
	year: "2024",
	categories: {
		dicot: { code: "D", name: "Dicotyledons" },
		monocot: { code: "Mo", name: "Monocotyledons" },
		gymno: { code: "G", name: "Gymnosperms" },
		fern: { code: "P", name: "Pteridophytes" },
		alga: { code: "A", name: "Algae" },
		fungus: { code: "F", name: "Fungi" },
		lichen: { code: "L", name: "Lichens" },
		moss: { code: "B", name: "Bryophytes" },
		liverwort: { code: "Lw", name: "Liverworts" },
		slimemould: { code: "My", name: "Myxomycetes" },
	},
	data: {
		total_species: {
			name: "Total Species",
			entries: [
				{ cid: "dicot", value: 8542 },
				{ cid: "monocot", value: 2156 },
				{ cid: "gymno", value: 12 },
				{ cid: "fern", value: 89 },
				{ cid: "alga", value: 1234 },
				{ cid: "fungus", value: 2567 },
				{ cid: "lichen", value: 456 },
				{ cid: "moss", value: 234 },
				{ cid: "liverwort", value: 123 },
				{ cid: "slimemould", value: 67 },
			],
		},
		endemic_species: {
			name: "Endemic Species",
			entries: [
				{ cid: "dicot", value: 6234 },
				{ cid: "monocot", value: 1567 },
				{ cid: "gymno", value: 8 },
				{ cid: "fern", value: 45 },
				{ cid: "alga", value: 890 },
				{ cid: "fungus", value: 1234 },
				{ cid: "lichen", value: 234 },
				{ cid: "moss", value: 123 },
				{ cid: "liverwort", value: 67 },
				{ cid: "slimemould", value: 34 },
			],
		},
		threatened_species: {
			name: "Threatened Species",
			entries: [
				{ cid: "dicot", value: 234 },
				{ cid: "monocot", value: 67 },
				{ cid: "gymno", value: 2 },
				{ cid: "fern", value: 5 },
				{ cid: "alga", value: 12 },
				{ cid: "fungus", value: 23 },
				{ cid: "lichen", value: 8 },
				{ cid: "moss", value: 4 },
				{ cid: "liverwort", value: 2 },
				{ cid: "slimemould", value: 1 },
			],
		},
	},
};

const mockDefinitions = [
	{
		name: "Total Species",
		text: "The total number of species recorded in Western Australia for each taxonomic group.",
	},
	{
		name: "Endemic Species",
		text: "Species that are found only in Western Australia and nowhere else in the world.",
	},
	{
		name: "Threatened Species",
		text: "Species that are listed as threatened under state or federal legislation.",
	},
];

const StatisticsTable = ({ data }: { data: typeof mockStatistics }) => {
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		// Simulate loading delay
		const timer = setTimeout(() => setIsLoading(false), 1000);
		return () => clearTimeout(timer);
	}, []);

	if (isLoading) {
		return (
			<Card>
				<CardContent className="flex justify-center items-center py-12">
					<div className="flex items-center space-x-2">
						<div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
						<span>Loading statistics...</span>
					</div>
				</CardContent>
			</Card>
		);
	}

	// Group categories
	const vascularCategories = ["dicot", "monocot", "gymno", "fern"];
	const cryptogamCategories = [
		"alga",
		"fungus",
		"lichen",
		"moss",
		"liverwort",
		"slimemould",
	];

	const calculateTotal = (entries: any[], categoryIds: string[]) => {
		return entries
			.filter((entry) => categoryIds.includes(entry.cid))
			.reduce((sum, entry) => sum + (entry.value || 0), 0);
	};

	const calculateGrandTotal = (entries: any[]) => {
		return entries.reduce((sum, entry) => sum + (entry.value || 0), 0);
	};

	const formatNumber = (num: number) => {
		return new Intl.NumberFormat("en-AU").format(num);
	};

	return (
		<div className="overflow-x-auto">
			<Table>
				<TableCaption className="text-left">
					<strong>Table 1.</strong> <strong>A</strong>: Algae;{" "}
					<strong>B</strong>: Bryophytes;
					<strong>Cr</strong>: Cryptogams; <strong>D</strong>:
					Dicotyledons; <strong>F</strong>: Fungi;
					<strong>G</strong>: Gymnosperms; <strong>L</strong>:
					Lichens; <strong>Lw</strong>: Liverworts;
					<strong>Mo</strong>: Monocotyledons; <strong>My</strong>:
					Myxomycetes;
					<strong>P</strong>: Pteridophytes; <strong>Va</strong>:
					Vascular Plants.
				</TableCaption>
				<TableHeader>
					<TableRow>
						<TableHead className="font-semibold">
							Statistic
						</TableHead>
						{vascularCategories.map((catId) => (
							<TableHead
								key={catId}
								className="text-center font-semibold"
							>
								{
									data.categories[
										catId as keyof typeof data.categories
									].code
								}
							</TableHead>
						))}
						<TableHead className="text-center font-bold">
							Va
						</TableHead>
						{cryptogamCategories.map((catId) => (
							<TableHead
								key={catId}
								className="text-center font-semibold"
							>
								{
									data.categories[
										catId as keyof typeof data.categories
									].code
								}
							</TableHead>
						))}
						<TableHead className="text-center font-bold">
							Cr
						</TableHead>
						<TableHead className="text-center font-bold">
							Total
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{Object.entries(data.data).map(([key, metric]) => {
						const vascularTotal = calculateTotal(
							metric.entries,
							vascularCategories
						);
						const cryptogamTotal = calculateTotal(
							metric.entries,
							cryptogamCategories
						);
						const grandTotal = calculateGrandTotal(metric.entries);

						return (
							<TableRow key={key}>
								<TableCell className="font-medium">
									{metric.name}
								</TableCell>
								{vascularCategories.map((catId) => {
									const entry = metric.entries.find(
										(e) => e.cid === catId
									);
									return (
										<TableCell
											key={catId}
											className="text-right"
										>
											{entry ? (
												formatNumber(entry.value)
											) : (
												<em>n/a</em>
											)}
										</TableCell>
									);
								})}
								<TableCell className="text-right font-semibold">
									{formatNumber(vascularTotal)}
								</TableCell>
								{cryptogamCategories.map((catId) => {
									const entry = metric.entries.find(
										(e) => e.cid === catId
									);
									return (
										<TableCell
											key={catId}
											className="text-right"
										>
											{entry ? (
												formatNumber(entry.value)
											) : (
												<em>n/a</em>
											)}
										</TableCell>
									);
								})}
								<TableCell className="text-right font-semibold">
									{formatNumber(cryptogamTotal)}
								</TableCell>
								<TableCell className="text-right font-bold">
									{formatNumber(grandTotal)}
								</TableCell>
							</TableRow>
						);
					})}
				</TableBody>
			</Table>
		</div>
	);
};

const DefinitionsList = ({
	definitions,
}: {
	definitions: typeof mockDefinitions;
}) => {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Definitions</CardTitle>
			</CardHeader>
			<CardContent>
				<p className="text-gray-600 mb-4">
					Definitions for terms used in the table above.
				</p>
				<dl className="space-y-4">
					{definitions.map((def, index) => (
						<div
							key={index}
							className={cn(
								"grid grid-cols-1 gap-2", // Mobile: stacked
								"sm:grid-cols-4 sm:gap-4" // Desktop: side by side
							)}
						>
							<dt className="font-semibold sm:col-span-1">
								{def.name}
							</dt>
							<dd className="text-gray-700 sm:col-span-3">
								{def.text}
							</dd>
						</div>
					))}
				</dl>
			</CardContent>
		</Card>
	);
};

const FloraStatisticsPage = () => {
	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				{/* Introduction */}
				<div>
					<p className="text-lg font-light leading-relaxed">
						Statistics for the Western Australian flora at or below
						the rank of species for all groups traditionally managed
						by herbaria, including vascular plants, algae, fungi,
						lichens, mosses and slime moulds.
					</p>
				</div>

				{/* Statistics Table */}
				<StatisticsTable data={mockStatistics} />

				{/* Definitions */}
				<DefinitionsList definitions={mockDefinitions} />

				{/* Additional Information */}
				<Card className="bg-gray-50">
					<CardHeader>
						<CardTitle>About These Statistics</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-gray-700 mb-4">
							These statistics are updated regularly as new
							species are discovered and taxonomic revisions are
							made. The data reflects the current state of
							knowledge about Western Australia's flora as
							maintained by the Western Australian Herbarium.
						</p>
						<p className="text-sm text-gray-500">
							Last updated: {mockStatistics.year}
						</p>
					</CardContent>
				</Card>
			</main>
		</div>
	);
};

export default FloraStatisticsPage;
