import { useMemo } from "react";
import { useNavigate } from "react-router";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { Button } from "@/shared/components/ui";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { useNameSearch } from "@/features/taxa";

interface FamilyGroup {
	name: string;
	nameCount: number;
}

const FamilyCard = ({ family }: { family: FamilyGroup }) => {
	const navigate = useNavigate();

	return (
		<article
			className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
			aria-labelledby={`family-${family.name}`}
		>
			<div className="flex gap-4 w-full items-center">
				<div className="flex-1">
					<h3
						id={`family-${family.name}`}
						className="text-xl font-semibold text-gray-900"
					>
						{family.name}
					</h3>
					<p className="text-sm text-gray-600 mt-1">
						{family.nameCount} name
						{family.nameCount !== 1 ? "s" : ""}
					</p>
				</div>

				<Button
					className="size-12 bg-blue-500 hover:bg-blue-600 text-white rounded flex justify-center items-center transition-colors"
					onClick={() =>
						navigate(
							`/browse/family/${encodeURIComponent(family.name)}`
						)
					}
					aria-label={`View names in ${family.name}`}
				>
					<MdOutlineKeyboardDoubleArrowRight size={28} />
				</Button>
			</div>
		</article>
	);
};

const BrowseWAFlora = () => {
	const { data, isPending, isError, error } = useNameSearch({
		page_size: 200,
	});

	// The name contract has no dedicated families endpoint, so the family index
	// is derived from the available names and sorted alphabetically.
	const families = useMemo<FamilyGroup[]>(() => {
		const counts = new Map<string, number>();
		for (const name of data?.results ?? []) {
			if (!name.family) continue;
			counts.set(name.family, (counts.get(name.family) ?? 0) + 1);
		}
		return Array.from(counts.entries())
			.map(([name, nameCount]) => ({ name, nameCount }))
			.sort((a, b) => a.name.localeCompare(b.name));
	}, [data]);

	return (
		<main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
			<header className="space-y-4">
				<h1 className="text-4xl font-semibold text-gray-900 leading-tight">
					Browse the Western Australia Flora
				</h1>
				<p className="text-xl font-light text-gray-700 leading-relaxed max-w-3xl">
					Browse the complete list of WA&apos;s families of plants,
					fungi, algae and protists. Select a family to view its
					component names, where the same content and functions become
					available for each taxon.
				</p>
			</header>

			{isPending && (
				<p className="text-gray-600" role="status">
					Loading families…
				</p>
			)}

			{isError && (
				<Alert className="border-red-300 bg-red-50">
					<AlertDescription className="text-red-800">
						{error.message ||
							"Something went wrong loading the family list."}
					</AlertDescription>
				</Alert>
			)}

			{data && (
				<section
					className="space-y-4"
					aria-label="Family listings"
				>
					{families.length > 0 ? (
						families.map((family) => (
							<FamilyCard key={family.name} family={family} />
						))
					) : (
						<p className="text-gray-600">No families available.</p>
					)}
				</section>
			)}
		</main>
	);
};

export default BrowseWAFlora;
