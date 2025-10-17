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
		active: true,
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

const iconData = [
	{
		icon: "🍃",
		name: "Taxon Profile",
		description:
			"Indicates that a profile of this taxon is available. Follow the link to see everything we know about the taxon.",
	},
	{
		icon: "🔑",
		name: "Interactive Key",
		description:
			"Indicates that an interactive key is available to help you identify taxa in this group. Follow the link to download the key and get started.",
	},
	{
		icon: "📷",
		name: "Photograph",
		description:
			"Indicates that a photograph of the taxon is available. Follow the link to see the photograph. See the photograph primer for more information.",
		hasLink: true,
		linkText: "photograph primer",
		linkPath: "/help/photos",
	},
	{
		icon: "🌱",
		name: "Specimens",
		description:
			"Indicates that specimens of this taxon are available. Follow the link to see them. Please note that you need an account to access this area of FloraBase.",
		hasLink: true,
		linkText: "need an account",
		linkPath: "/signup",
	},
	{
		icon: "T",
		name: "Threatened",
		description:
			"Indicates that the associated taxon name is considered threatened in Western Australia.",
		hasLink: true,
		linkText: "threatened in Western Australia",
		linkPath: "/help/conservation-codes",
	},
	{
		icon: "X",
		name: "Presumed Extinct",
		description:
			"Indicates that the associated taxon name is considered presumed extinct in Western Australia.",
		hasLink: true,
		linkText: "presumed extinct in Western Australia",
		linkPath: "/help/conservation-codes",
	},
	{
		icon: "1",
		name: "Priority 1",
		description:
			"Indicates that the associated taxon name is considered to be a priority 1 taxon in Western Australia.",
		hasLink: true,
		linkText: "priority 1 taxon in Western Australia",
		linkPath: "/help/conservation-codes",
	},
	{
		icon: "2",
		name: "Priority 2",
		description:
			"Indicates that the associated taxon name is considered to be a priority 2 taxon in Western Australia.",
		hasLink: true,
		linkText: "priority 2 taxon in Western Australia",
		linkPath: "/help/conservation-codes",
	},
	{
		icon: "3",
		name: "Priority 3",
		description:
			"Indicates that the associated taxon name is considered to be a priority 3 taxon in Western Australia.",
		hasLink: true,
		linkText: "priority 3 taxon in Western Australia",
		linkPath: "/help/conservation-codes",
	},
	{
		icon: "4",
		name: "Priority 4",
		description:
			"Indicates that the associated taxon name is considered to be a priority 4 taxon in Western Australia.",
		hasLink: true,
		linkText: "priority 4 taxon in Western Australia",
		linkPath: "/help/conservation-codes",
	},
	{
		icon: "5",
		name: "Priority 5",
		description:
			"Indicates that the associated taxon name is considered to be a priority 5 taxon in Western Australia.",
		hasLink: true,
		linkText: "priority 5 taxon in Western Australia",
		linkPath: "/help/conservation-codes",
	},
	{
		icon: "⭐",
		name: "Mixed Naturalised Status",
		description:
			"Indicates that the associated taxon name is considered to be native in part of its range and naturalised elsewhere.",
	},
	{
		icon: "★",
		name: "Alien",
		description:
			"Indicates that the associated taxon name is considered to be alien to Western Australia. This means it is a weed, or it is naturalised.",
	},
	{
		icon: "⚠️",
		name: "Uncertain Naturalised Status",
		description:
			"Indicates that the associated taxon name's naturalisation status in Western Australia is not certain.",
	},
	{
		icon: "□",
		name: "Native and not threatened",
		description:
			"Indicates that the associated taxon name is considered to be native and not threatened. It may still be non-current.",
	},
	{
		icon: "✅",
		name: "Current",
		description:
			"Indicates that the taxon name is considered to be current. Tap the button to see more information about the relationship of the taxon name to others. Read more about names.",
		hasLink: true,
		linkText: "more about names",
		linkPath: "/help/names",
	},
	{
		icon: "❌",
		name: "Not Current",
		description:
			"Indicates that the taxon name is considered to be non-current. Other names are considered to be more correct by Herbarium scientists. Tap the button to see more information about the relationship of the taxon name to others. Read more about names.",
		hasLink: true,
		linkText: "more about names",
		linkPath: "/help/names",
	},
	{
		icon: "🔧",
		name: "Correction",
		description:
			"Indicates that a correction form is available that may be used to provide feedback on the name to Herbarium staff.",
	},
	{
		icon: "▶",
		name: "Navigation (down)",
		description:
			"Indicates that more information is available on the taxonomic group. Clicking the icon opens the group, displaying the group's child taxa.",
	},
	{
		icon: "▼",
		name: "Navigation (up)",
		description:
			"Indicates that the next level down in the taxonomic hierarchy is open showing information for that taxonomic group. Clicking the icon closes that group.",
	},
];

const HelpSearchIconsPage = () => {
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
									Throughout FloraBase we provide icons that
									are used to indicate a link to more
									information, or simply provide some visual
									information.
								</p>
							</div>

							{/* Icons Table */}
							<Card>
								<CardHeader>
									<CardTitle>Search Result Icons</CardTitle>
								</CardHeader>
								<CardContent>
									{/* Mobile-friendly layout */}
									<div className="space-y-6">
										{iconData.map((item, index) => (
											<div
												key={index}
												className="border-b border-gray-200 pb-4 last:border-b-0"
											>
												<div
													className={cn(
														"flex flex-col gap-3", // Mobile: stacked
														"sm:flex-row sm:items-start sm:gap-4" // Desktop: horizontal
													)}
												>
													<div className="flex items-center gap-3 sm:min-w-[200px]">
														<span className="text-2xl">
															{item.icon}
														</span>
														<span className="font-semibold text-gray-900">
															{item.name}
														</span>
													</div>
													<div className="flex-1">
														<p className="text-gray-700 leading-relaxed">
															{item.hasLink ? (
																<span>
																	{
																		item.description.split(
																			item.linkText
																		)[0]
																	}
																	<Button
																		variant="link"
																		onClick={() =>
																			navigate(
																				item.linkPath
																			)
																		}
																		className="p-0 h-auto text-blue-600 underline touch-manipulation"
																	>
																		{
																			item.linkText
																		}
																	</Button>
																	{
																		item.description.split(
																			item.linkText
																		)[1]
																	}
																</span>
															) : (
																item.description
															)}
														</p>
													</div>
												</div>
											</div>
										))}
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

export default HelpSearchIconsPage;
