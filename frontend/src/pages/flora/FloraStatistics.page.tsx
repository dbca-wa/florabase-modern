import type { FloraStatistics } from "@/shared/types";
import { useFloraStatistics } from "@/features/flora";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/shared/components/ui/table";

const formatNumber = (value: number) =>
	new Intl.NumberFormat("en-AU").format(value);

// Labels and short explanations for each summary figure. Static reference copy,
// not data pretending to come from the API.
const summaryRows: {
	key: keyof FloraStatistics;
	label: string;
	definition: string;
}[] = [
	{
		key: "total_names",
		label: "Total names",
		definition:
			"All names on record, including currently accepted names and their synonyms.",
	},
	{
		key: "current_names",
		label: "Current names",
		definition: "Names that are currently accepted in the WA Census.",
	},
	{
		key: "families",
		label: "Families",
		definition: "Distinct plant families represented in the flora.",
	},
	{
		key: "genera",
		label: "Genera",
		definition: "Distinct genera represented in the flora.",
	},
	{
		key: "species",
		label: "Species",
		definition: "Distinct species at or below the rank of species.",
	},
	{
		key: "naturalised",
		label: "Naturalised",
		definition:
			"Introduced taxa that have established self-sustaining populations.",
	},
	{
		key: "conservation_taxa",
		label: "Conservation taxa",
		definition:
			"Taxa listed as threatened or priority under conservation legislation.",
	},
];

const SummaryTable = ({ stats }: { stats: FloraStatistics }) => (
	<div className="overflow-x-auto">
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead className="font-semibold">Statistic</TableHead>
					<TableHead className="text-right font-semibold">
						Count
					</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{summaryRows.map((row) => (
					<TableRow key={row.key}>
						<TableCell className="font-medium">
							{row.label}
						</TableCell>
						<TableCell className="text-right">
							{formatNumber(stats[row.key])}
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	</div>
);

const DefinitionsList = () => (
	<Card>
		<CardHeader>
			<CardTitle>Definitions</CardTitle>
		</CardHeader>
		<CardContent>
			<p className="text-gray-600 mb-4">
				Definitions for the figures shown above.
			</p>
			<dl className="space-y-4">
				{summaryRows.map((row) => (
					<div
						key={row.key}
						className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:gap-4"
					>
						<dt className="font-semibold sm:col-span-1">
							{row.label}
						</dt>
						<dd className="text-gray-700 sm:col-span-3">
							{row.definition}
						</dd>
					</div>
				))}
			</dl>
		</CardContent>
	</Card>
);

const FloraStatisticsPage = () => {
	const { data: stats, isLoading, isError } = useFloraStatistics();

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div>
					<p className="text-lg font-light leading-relaxed">
						Statistics for the Western Australian flora at or below
						the rank of species for all groups traditionally managed
						by herbaria, including vascular plants, algae, fungi,
						lichens, mosses and slime moulds.
					</p>
				</div>

				{isLoading && (
					<Card>
						<CardContent className="flex justify-center items-center py-12">
							<span>Loading statistics…</span>
						</CardContent>
					</Card>
				)}

				{isError && (
					<Card>
						<CardContent className="py-8">
							<p className="text-gray-700">
								Statistics could not be loaded right now.
							</p>
						</CardContent>
					</Card>
				)}

				{!isLoading && !isError && stats && (
					<>
						<SummaryTable stats={stats} />
						<DefinitionsList />
					</>
				)}

				<Card className="bg-gray-50">
					<CardHeader>
						<CardTitle>About these statistics</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-gray-700">
							These statistics are updated regularly as new species
							are discovered and taxonomic revisions are made. The
							data reflects the current state of knowledge about
							Western Australia's flora as maintained by the
							Western Australian Herbarium.
						</p>
					</CardContent>
				</Card>
			</main>
		</div>
	);
};

export default FloraStatisticsPage;
