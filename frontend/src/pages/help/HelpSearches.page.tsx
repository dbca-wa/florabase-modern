import { useNavigate } from "react-router-dom";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";

const helpNavItems = [
	{
		id: "help-introduction",
		title: "Introduction to FloraBase",
		href: "/help",
	},
	{
		id: "help-glossary",
		title: "Botanical Glossary",
		href: "/help/glossary",
	},
	{
		id: "help-conservation-codes",
		title: "Conservation Codes",
		href: "/help/conservation-codes",
	},
	{ id: "help-contact-us", title: "Contact", href: "/help/contact" },
	{
		id: "help-copyright",
		title: "Copyright and Conditions of Use",
		href: "/help/copyright",
	},
	{ id: "help-keys", title: "Interactive Keys", href: "/help/keys" },
	{ id: "help-maps", title: "Maps", href: "/help/maps" },
	{ id: "help-photos", title: "Photographs", href: "/help/photos" },
	{ id: "help-names", title: "Plant Names", href: "/help/names" },
	{
		id: "help-docs",
		title: "Publication Guidelines and Tutorials",
		href: "/help/docs",
	},
	{
		id: "help-resources",
		title: "Resources",
		subtitle: "Downloads and Links",
		href: "/help/resources",
	},
	{
		id: "help-icons",
		title: "About the Search Icons",
		href: "/help/searchicons",
	},
	{
		id: "help-search",
		title: "Searching FloraBase",
		href: "/help/searches",
		active: true,
	},
];

const HelpNavigation = ({ className }: { className?: string }) => {
	const navigate = useNavigate();

	return (
		<Card className={className}>
			<CardHeader>
				<CardTitle>Help</CardTitle>
			</CardHeader>
			<CardContent className="p-0">
				<div className="space-y-1">
					{helpNavItems.map((item) => (
						<Button
							key={item.id}
							variant={item.active ? "default" : "ghost"}
							onClick={() => navigate(item.href)}
							className={cn(
								"w-full justify-start min-h-[44px] touch-manipulation text-left",
								"px-4 py-3 rounded-none border-0",
								item.active &&
									"bg-blue-50 text-blue-700 hover:bg-blue-100"
							)}
						>
							<div className="flex flex-col items-start">
								<span className="font-medium">
									{item.title}
								</span>
								{item.subtitle && (
									<span className="text-xs text-gray-500 mt-1">
										{item.subtitle}
									</span>
								)}
							</div>
						</Button>
					))}
				</div>
			</CardContent>
		</Card>
	);
};

const searchTips = [
	{
		title: "Basic Search",
		description:
			"Enter a plant name (scientific or common) in the search box to find information about Western Australian flora.",
		examples: ["Eucalyptus", "Banksia", "Wattle"],
	},
	{
		title: "Advanced Search",
		description:
			"Use the advanced search form to combine multiple criteria such as family, genus, conservation status, and geographic region.",
		examples: [
			"Family: Proteaceae + Region: Perth",
			"Conservation Status: Threatened",
		],
	},
	{
		title: "Browse by Family",
		description:
			"Browse the taxonomic hierarchy starting with plant families, then genera, then species.",
		examples: [
			"Browse Families → Proteaceae → Banksia → Banksia menziesii",
		],
	},
	{
		title: "Interactive Keys",
		description:
			"Use identification keys to identify unknown plants by answering questions about their characteristics.",
		examples: ["Key to Families", "Key to Eucalyptus Species"],
	},
];

const HelpSearchesPage = () => {
	const navigate = useNavigate();

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content */}
					<div className="lg:col-span-3">
						<div className="space-y-6">
							{/* Introduction */}
							<div>
								<p className="text-lg font-light leading-relaxed">
									Learn how to effectively search FloraBase to
									find information about Western Australian
									plants.
								</p>
							</div>

							{/* Search Methods */}
							<div className="space-y-6">
								{searchTips.map((tip, index) => (
									<Card key={index}>
										<CardHeader>
											<CardTitle className="text-xl">
												{tip.title}
											</CardTitle>
										</CardHeader>
										<CardContent>
											<p className="text-gray-700 mb-4">
												{tip.description}
											</p>
											{tip.examples && (
												<div>
													<h4 className="font-semibold text-gray-900 mb-2">
														Examples:
													</h4>
													<ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
														{tip.examples.map(
															(
																example,
																exampleIndex
															) => (
																<li
																	key={
																		exampleIndex
																	}
																>
																	{example}
																</li>
															)
														)}
													</ul>
												</div>
											)}
										</CardContent>
									</Card>
								))}
							</div>

							{/* Quick Links */}
							<Card>
								<CardHeader>
									<CardTitle className="text-xl">
										Quick Access
									</CardTitle>
								</CardHeader>
								<CardContent>
									<div
										className={cn(
											"grid grid-cols-1 gap-3", // Mobile: 1 column
											"sm:grid-cols-2" // Desktop: 2 columns
										)}
									>
										<Button
											onClick={() =>
												navigate("/search/advanced")
											}
											className="min-h-[44px] touch-manipulation"
										>
											Advanced Search
										</Button>
										<Button
											variant="outline"
											onClick={() =>
												navigate("/browse/family")
											}
											className="min-h-[44px] touch-manipulation"
										>
											Browse Families
										</Button>
										<Button
											variant="outline"
											onClick={() => navigate("/keys")}
											className="min-h-[44px] touch-manipulation"
										>
											Interactive Keys
										</Button>
										<Button
											variant="outline"
											onClick={() =>
												navigate("/help/searchicons")
											}
											className="min-h-[44px] touch-manipulation"
										>
											Search Icons Guide
										</Button>
									</div>
								</CardContent>
							</Card>
						</div>
					</div>

					{/* Sidebar - Help Navigation */}
					<div className="lg:col-span-1">
						<HelpNavigation className="sticky top-6" />
					</div>
				</div>
			</main>
		</div>
	);
};

export default HelpSearchesPage;
