import { useState } from "react";
import { useNavigate } from "react-router";
import { cn } from "@/shared/utils";
import { useKeys } from "@/features/keys";
import type { KeyListItem } from "@/features/keys";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Input } from "@/shared/components/ui/input";

const KeyCard = ({ keyData }: { keyData: KeyListItem }) => {
	const navigate = useNavigate();

	return (
		<Card className="h-full hover:shadow-md transition-shadow">
			<CardHeader>
				{keyData.category && (
					<div className="mb-2">
						<Badge variant="outline" className="text-xs">
							{keyData.category}
						</Badge>
					</div>
				)}
				<CardTitle className="text-lg leading-tight">
					{keyData.title}
				</CardTitle>
			</CardHeader>
			<CardContent>
				{keyData.description && (
					<p className="text-gray-600 mb-4 text-sm leading-relaxed">
						{keyData.description}
					</p>
				)}
				<Button
					onClick={() => navigate(`/keys/taxon/${keyData.taxon}`)}
					className="w-full min-h-[44px] touch-manipulation"
				>
					View Key
				</Button>
			</CardContent>
		</Card>
	);
};

const BrowseInteractiveFloraKeysPage = () => {
	const [search, setSearch] = useState("");
	const { data: keys, isLoading, isError } = useKeys();

	const filteredKeys = (keys ?? []).filter((key) =>
		search === ""
			? true
			: key.title.toLowerCase().includes(search.toLowerCase())
	);

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div>
					<p className="text-lg font-light leading-relaxed">
						Interactive identification keys help you identify Western
						Australian plants by guiding you through a series of
						questions about plant characteristics. Choose a key below
						to begin the identification process.
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					<div className="lg:col-span-3">
						{isLoading && (
							<p className="text-gray-500 py-8">Loading keys...</p>
						)}
						{isError && (
							<p className="text-red-600 py-8">
								Unable to load keys. Please try again later.
							</p>
						)}
						{!isLoading && !isError && filteredKeys.length === 0 && (
							<Card>
								<CardContent className="text-center py-12">
									<p className="text-gray-500 text-lg">
										No keys found.
									</p>
								</CardContent>
							</Card>
						)}
						{filteredKeys.length > 0 && (
							<div
								className={cn(
									"grid grid-cols-1 gap-6",
									"md:grid-cols-2"
								)}
							>
								{filteredKeys.map((key) => (
									<KeyCard key={key.id} keyData={key} />
								))}
							</div>
						)}
					</div>

					<div className="lg:col-span-1">
						<Card>
							<CardHeader>
								<CardTitle className="text-lg">
									Filter Keys
								</CardTitle>
							</CardHeader>
							<CardContent>
								<label
									htmlFor="key-search"
									className="block text-sm font-medium text-gray-700 mb-2"
								>
									Search Keys
								</label>
								<Input
									id="key-search"
									type="search"
									placeholder="Search by title..."
									value={search}
									onChange={(e) => setSearch(e.target.value)}
									className="min-h-[44px] touch-manipulation"
								/>
							</CardContent>
						</Card>
					</div>
				</div>

				<Card className="bg-blue-50">
					<CardHeader>
						<CardTitle>How to Use Interactive Keys</CardTitle>
					</CardHeader>
					<CardContent>
						<div className={cn("grid grid-cols-1 gap-4", "md:grid-cols-2")}>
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
									<li>• Use a hand lens for small features</li>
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
