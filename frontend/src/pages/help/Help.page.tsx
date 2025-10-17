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
		active: true,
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

export const HelpPage = () => {
	const navigate = useNavigate();

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content */}
					<div className="lg:col-span-3">
						<div className="space-y-6">
							{/* Introduction */}
							<div className="prose max-w-none">
								<p className="text-lg font-light leading-relaxed">
									FloraBase is a dynamic and interactive
									resource that provides information about
									Western Australia's extraordinary botanical
									diversity.
								</p>

								<p>
									You can find the current name and accepted
									classification, known distribution and
									conservation status of native and introduced
									plants, mosses, lichens, algae, fungi and
									protists. There are also photographs,
									descriptions and identification tools for a
									growing number of species.
								</p>

								<p>
									FloraBase draws on the census of plant names
									managed by staff at the Western Australian
									Herbarium and data associated with more than
									750,000 herbarium specimens collected from
									across the State and beyond. These data can
									be accessed by registered users or via the{" "}
									<a
										href="https://avh.ala.org.au"
										target="_blank"
										rel="noopener noreferrer"
										className="text-blue-600 hover:text-blue-800 underline"
									>
										Australasian Virtual Herbarium
									</a>
									.
								</p>

								<p>
									New species continue to be discovered
									through taxonomic research and flora
									surveys, many of which are named and
									described in the Herbarium's journal{" "}
									<em>
										<Button
											variant="link"
											onClick={() => navigate("/nuytsia")}
											className="p-0 h-auto text-blue-600 underline italic touch-manipulation"
										>
											Nuytsia
										</Button>
									</em>
									. FloraBase is continually updated in
									accordance with the latest research and as
									herbarium specimens are reclassified or
									newly added to the collection at the Western
									Australian Herbarium.
								</p>

								<p>
									FloraBase was first published online on 10
									October 1998 and has been updated steadily
									since that time: Version{" "}
									<strong>4.0 (2024)</strong>; Version 3.0
									(2015); Version 2.9 (2014); Version 2.8
									(2013); Version 2.7 (2012); Version 2.6
									(2011); Version 2.5 (2010); Version 2
									(2005); Version 1 (1998).
								</p>
							</div>

							{/* Contact Section */}
							<Card>
								<CardHeader>
									<CardTitle className="text-xl">
										Contact Us
									</CardTitle>
								</CardHeader>
								<CardContent>
									<p>
										If you have any comments about this
										site,{" "}
										<Button
											variant="link"
											onClick={() =>
												navigate("/help/contact")
											}
											className="p-0 h-auto text-blue-600 underline touch-manipulation"
										>
											please send us your feedback
										</Button>
										, we appreciate it!
									</p>
								</CardContent>
							</Card>

							{/* Copyright Section */}
							<Card>
								<CardHeader>
									<CardTitle className="text-xl">
										Copyright
									</CardTitle>
								</CardHeader>
								<CardContent>
									<p>
										Publication or other use of information
										from FloraBase is unauthorised unless
										that use conforms to the policy set out
										in our{" "}
										<Button
											variant="link"
											onClick={() =>
												navigate(
													"/help/copyright#copyright"
												)
											}
											className="p-0 h-auto text-blue-600 underline font-semibold touch-manipulation"
										>
											full copyright statement
										</Button>
										. Appropriate acknowledgement of the
										Western Australian Herbarium must always
										be given.
									</p>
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

export default HelpPage;
