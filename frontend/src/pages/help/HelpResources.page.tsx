import { useNavigate } from "react-router";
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
		active: true,
	},
	{
		id: "help-icons",
		title: "About the Search Icons",
		href: "/help/searchicons",
	},
	{ id: "help-search", title: "Searching FloraBase", href: "/help/searches" },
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

interface ResourceItem {
	name: string;
	description: string;
	url?: string;
	internal?: string;
}

interface ResourceCategory {
	title: string;
	items: ResourceItem[];
}

const resourceCategories: ResourceCategory[] = [
	{
		title: "Downloads",
		items: [
			{
				name: "Species Lists",
				description: "Downloadable lists of Western Australian flora",
			},
			{
				name: "Distribution Data",
				description: "Geographic distribution datasets",
			},
			{
				name: "Conservation Status Lists",
				description: "Current conservation status information",
			},
		],
	},
	{
		title: "External Links",
		items: [
			{
				name: "Australasian Virtual Herbarium",
				description: "Access to herbarium specimens across Australia",
				url: "https://avh.ala.org.au",
			},
			{
				name: "Western Australian Herbarium",
				description: "Official herbarium website",
				url: "https://www.dbca.wa.gov.au",
			},
			{
				name: "Atlas of Living Australia",
				description: "National biodiversity database",
				url: "https://ala.org.au",
			},
		],
	},
	{
		title: "Publications",
		items: [
			{
				name: "Nuytsia Journal",
				description: "Botanical research journal",
				internal: "/nuytsia",
			},
			{
				name: "Flora Guides",
				description: "Field guides and identification resources",
			},
			{
				name: "Research Papers",
				description: "Scientific publications and taxonomic studies",
			},
		],
	},
];

const HelpResourcesPage = () => {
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
									Additional resources, downloads, and links
									related to Western Australian flora and
									botanical research.
								</p>
							</div>

							{/* Resource Categories */}
							{resourceCategories.map((category, index) => (
								<Card key={index}>
									<CardHeader>
										<CardTitle className="text-xl">
											{category.title}
										</CardTitle>
									</CardHeader>
									<CardContent>
										<div className="space-y-4">
											{category.items.map(
												(item, itemIndex) => (
													<div
														key={itemIndex}
														className="border-b border-gray-200 pb-4 last:border-b-0"
													>
														<div className="flex flex-col space-y-2">
															<div className="flex items-start justify-between">
																<h4 className="font-semibold text-gray-900">
																	{item.name}
																</h4>
																{(item.url ||
																	item.internal) && (
																	<Button
																		variant="outline"
																		size="sm"
																		onClick={() => {
																			if (
																				item.url
																			) {
																				window.open(
																					item.url,
																					"_blank"
																				);
																			} else if (
																				item.internal
																			) {
																				navigate(
																					item.internal
																				);
																			}
																		}}
																		className="min-h-[44px] touch-manipulation"
																	>
																		{item.url
																			? "Visit"
																			: "View"}
																	</Button>
																)}
															</div>
															<p className="text-gray-600 text-sm">
																{
																	item.description
																}
															</p>
														</div>
													</div>
												)
											)}
										</div>
									</CardContent>
								</Card>
							))}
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

export default HelpResourcesPage;
