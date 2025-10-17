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
	{ id: "help-maps", title: "Maps", href: "/help/maps", active: true },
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

const HelpMapsPage = () => {
	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content */}
					<div className="lg:col-span-3">
						<div className="space-y-6">
							<div className="prose max-w-none">
								<p className="text-lg font-light leading-relaxed">
									Information about the distribution maps and
									mapping features available in FloraBase.
								</p>

								<p>
									FloraBase provides distribution maps showing
									where plant species have been recorded
									across Western Australia. These maps are
									based on herbarium specimen records and
									field observations.
								</p>

								<p>
									Maps display occurrence data at various
									scales and can help users understand the
									geographic distribution patterns of Western
									Australian flora.
								</p>
							</div>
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

export default HelpMapsPage;
