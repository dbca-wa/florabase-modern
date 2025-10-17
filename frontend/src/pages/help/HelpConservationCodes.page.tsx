import { useNavigate } from "react-router-dom";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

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
		active: true,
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

const HelpConservationCodesPage = () => {
	const navigate = useNavigate();

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content */}
					<div className="lg:col-span-3">
						<div className="space-y-6">
							{/* Information Alert */}
							<Alert>
								<AlertDescription>
									<p>
										A summary and definition of the
										Conservation Codes applied to plants in
										Western Australia may be found on our{" "}
										<a
											href="https://www.dbca.wa.gov.au/management/threatened-species-and-communities/nominations-listing"
											target="_blank"
											rel="noopener noreferrer"
											className="text-blue-600 hover:text-blue-800 underline"
										>
											Threatened species and communities
										</a>{" "}
										page.
									</p>
								</AlertDescription>
							</Alert>

							{/* Main Content */}
							<div className="prose max-w-none">
								<p className="text-lg font-light leading-relaxed">
									Under the Biodiversity Conservation Act
									2016, the Minister for Environment may list
									species of flora as threatened flora in the
									categories of critically endangered,
									endangered or vulnerable if they are
									considered to be in danger of extinction or
									otherwise following the ministerial
									guidelines.
								</p>

								<p>
									It is possible to search the Flora of
									Western Australia by conservation code
									paired with other search terms to generate a
									custom listing. Examples include:
								</p>

								<ul className="space-y-3">
									<li>
										<Button
											variant="link"
											onClick={() =>
												navigate(
													"/search/advanced?conscode=T"
												)
											}
											className="p-0 h-auto text-blue-600 underline touch-manipulation text-left"
										>
											List all the taxon names with a
											conservation code of Threatened
										</Button>
										.
									</li>
									<li>
										<Button
											variant="link"
											onClick={() =>
												navigate(
													"/search/advanced?conscode=T&layer1=IBRA&a1=SWA"
												)
											}
											className="p-0 h-auto text-blue-600 underline touch-manipulation text-left"
										>
											List all the taxon names with a
											conservation code of Threatened that
											are known to occur in the Swan
											Coastal Plain IBRA region
										</Button>
										.
									</li>
								</ul>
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

export default HelpConservationCodesPage;
