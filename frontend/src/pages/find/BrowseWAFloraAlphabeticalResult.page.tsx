import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router";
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
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { ScientificName } from "@/shared/components/ScientificName";
import { scientificNameText } from "@/shared/utils";
import type { Name } from "@/shared/types";
import { useNameSearch } from "@/features/taxa";

const NameCard = ({ name }: { name: Name }) => {
	const navigate = useNavigate();
	return (
		<Card className="hover:shadow-md transition-shadow">
			<CardContent className="p-4">
				<div className="flex flex-col space-y-3">
					<div className="flex items-start justify-between">
						<div className="flex-1">
							<h3 className="text-lg font-semibold text-gray-900">
								<ScientificName name={name} />
							</h3>
							{name.vernacular_name && (
								<p className="text-sm text-gray-600 mt-1">
									{name.vernacular_name}
								</p>
							)}
						</div>
						{name.conservation_code && (
							<Badge variant="secondary" className="ml-2 shrink-0">
								{name.conservation_code}
							</Badge>
						)}
					</div>

					{!name.is_current && (
						<Badge variant="outline" className="self-start text-xs">
							Not current
						</Badge>
					)}

					<div
						className={cn(
							"flex flex-col gap-2",
							"sm:flex-row"
						)}
					>
						<Button
							onClick={() =>
								navigate(`/browse/profile/${name.id}`)
							}
							className="min-h-[44px] touch-manipulation flex-1"
						>
							View Profile
						</Button>
						{name.has_photo && (
							<Button
								variant="outline"
								onClick={() =>
									navigate(`/browse/image/${name.id}`)
								}
								className="min-h-[44px] touch-manipulation flex-1"
							>
								Photos
							</Button>
						)}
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
}) => (
	<Card>
		<CardHeader>
			<CardTitle className="text-lg">Filter Names</CardTitle>
		</CardHeader>
		<CardContent>
			<Input
				type="search"
				placeholder="Filter within family…"
				value={searchTerm}
				onChange={(e) => onSearchChange(e.target.value)}
				className="min-h-[44px] touch-manipulation"
			/>
		</CardContent>
	</Card>
);

const BrowseWAFloraAlphabeticalResultPage = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const [searchTerm, setSearchTerm] = useState("");

	// The browse route passes the family through the id segment.
	const family = id ?? "";

	const { data, isPending, isError, error } = useNameSearch({
		family,
		page_size: 100,
	});

	const filtered = useMemo(() => {
		const results = data?.results ?? [];
		if (!searchTerm) return results;
		const needle = searchTerm.toLowerCase();
		return results.filter((name) => {
			const label = scientificNameText(name).toLowerCase();
			const vernacular = name.vernacular_name?.toLowerCase() ?? "";
			return label.includes(needle) || vernacular.includes(needle);
		});
	}, [data, searchTerm]);

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-6">
				<nav className="flex items-center space-x-2 text-sm">
					<Button
						variant="link"
						onClick={() => navigate("/browse/family")}
						className="p-0 h-auto text-blue-600 underline touch-manipulation"
					>
						Browse Families
					</Button>
					<span className="text-gray-400">›</span>
					<span className="text-gray-600">{family}</span>
				</nav>

				<Card>
					<CardHeader>
						<CardTitle className="text-2xl">{family}</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex flex-wrap gap-4 text-sm">
							<div className="flex items-center space-x-2">
								<span className="font-medium">Names:</span>
								<Badge variant="outline">
									{data?.count ?? 0}
								</Badge>
							</div>
						</div>
					</CardContent>
				</Card>

				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					<div className="lg:col-span-3">
						<div className="space-y-6">
							<div className="flex items-center justify-between">
								<h2 className="text-xl font-semibold">
									Names{" "}
									{searchTerm
										? `matching "${searchTerm}"`
										: `in ${family}`}
								</h2>
								<span className="text-sm text-gray-500">
									{filtered.length} result
									{filtered.length !== 1 ? "s" : ""}
								</span>
							</div>

							{isPending && (
								<p className="text-gray-600" role="status">
									Loading names…
								</p>
							)}

							{isError && (
								<Alert className="border-red-300 bg-red-50">
									<AlertDescription className="text-red-800">
										{error.message ||
											"Something went wrong loading this family."}
									</AlertDescription>
								</Alert>
							)}

							{data &&
								(filtered.length > 0 ? (
									<div
										className={cn(
											"grid grid-cols-1 gap-4",
											"md:grid-cols-2"
										)}
									>
										{filtered.map((name) => (
											<NameCard
												key={name.id}
												name={name}
											/>
										))}
									</div>
								) : (
									<Card>
										<CardContent className="text-center py-12">
											<p className="text-gray-500 text-lg mb-4">
												{searchTerm
													? `No names found matching "${searchTerm}"`
													: `No names found in ${family}`}
											</p>
											{searchTerm && (
												<Button
													variant="outline"
													onClick={() =>
														setSearchTerm("")
													}
													className="min-h-[44px] touch-manipulation"
												>
													Clear Filter
												</Button>
											)}
										</CardContent>
									</Card>
								))}
						</div>
					</div>

					<div className="lg:col-span-1 space-y-6">
						<SearchSection
							searchTerm={searchTerm}
							onSearchChange={setSearchTerm}
						/>
					</div>
				</div>
			</main>
		</div>
	);
};

export default BrowseWAFloraAlphabeticalResultPage;
