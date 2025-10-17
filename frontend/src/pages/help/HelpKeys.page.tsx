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
	{
		id: "help-keys",
		title: "Interactive Keys",
		href: "/help/keys",
		active: true,
	},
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

const HelpKeysPage = () => {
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
								<p>
									To run some of the Interactive Keys provided
									in FloraBase, you will need to install some
									extra software. Interactive Keys give you
									access to an expert at your finger tips. The
									tools they have written help you to identify
									plants, fungi and algae in FloraBase. The{" "}
									<strong>tutorials</strong>
									may also be handy to help explain how the
									software works.
								</p>

								<p>
									After installing the software, visit a page
									that allows you to download a key and click
									the link. The software should be started
									automatically by your browser.
								</p>
							</div>

							{/* Quick Access Button */}
							<Card>
								<CardContent className="p-6">
									<Button
										onClick={() => navigate("/keys")}
										className="w-full min-h-[60px] text-lg touch-manipulation"
									>
										<strong>
											I've installed the DELTA software,
											take me to the keys!
										</strong>
									</Button>
								</CardContent>
							</Card>

							{/* Lucid Section */}
							<Card>
								<CardHeader>
									<CardTitle className="text-xl">
										Lucid
									</CardTitle>
								</CardHeader>
								<CardContent className="prose max-w-none">
									<p>
										Some of our keys are written using{" "}
										<a
											href="http://lucidcentral.com"
											target="_blank"
											rel="noopener noreferrer"
											className="text-blue-600 hover:text-blue-800 underline"
										>
											Identic's Lucid software
										</a>
										. As of February 2017, the keys we
										provide do not require you to install
										any additional software as they run in
										your web browser. The only requirement
										is that you have enabled Javascript in
										your web browser.
									</p>
								</CardContent>
							</Card>

							{/* DELTA System Section */}
							<Card>
								<CardHeader>
									<CardTitle className="text-xl">
										DELTA System
									</CardTitle>
								</CardHeader>
								<CardContent className="prose max-w-none space-y-6">
									<p>
										Some of our keys are written using the
										DELTA System. These keys require that
										you install the Intkey software, which
										is available from several places:
									</p>

									{/* Open DELTA */}
									<Card className="border-2">
										<CardHeader>
											<CardTitle className="text-lg">
												Windows, Macintosh, Linux (Open
												DELTA)
											</CardTitle>
										</CardHeader>
										<CardContent className="space-y-4">
											<p>
												Download the version appropriate
												for your operating system. For
												Windows users, be sure to choose
												the installer{" "}
												<strong>without JRE</strong>.
											</p>
											<p>
												<em>
													Unless there are reasons to
													do so, you should choose
													this software over the older
													CSIRO DELTA project.
												</em>
											</p>
											<p>
												This software is the Atlas of
												Living Australia-funded Open
												DELTA, a rewrite of CSIRO DELTA
												(see below) enabling it to be
												used on any operating system
												that runs Java.
											</p>
											<div
												className={cn(
													"flex flex-col gap-3", // Mobile: stacked
													"sm:flex-row" // Desktop: horizontal
												)}
											>
												<Button
													onClick={() =>
														window.open(
															"https://www.java.com/en/download/",
															"_blank"
														)
													}
													className="min-h-[44px] touch-manipulation flex-1"
												>
													1. Download and install Java
												</Button>
												<Button
													onClick={() =>
														window.open(
															"https://downloads.ala.org.au/p/Open%20DELTA",
															"_blank"
														)
													}
													className="min-h-[44px] touch-manipulation flex-1"
												>
													2. Download the Open DELTA
													software
												</Button>
											</div>
										</CardContent>
									</Card>

									{/* CSIRO DELTA */}
									<Card className="border-2">
										<CardHeader>
											<CardTitle className="text-lg">
												Windows-only (CSIRO DELTA)
											</CardTitle>
										</CardHeader>
										<CardContent className="space-y-4">
											<p>
												This software requires Windows
												(from 95 through to XP) although
												there are ways to install it on
												later versions. Instructions on
												installing this software on
												later and earlier versions of
												Windows are available from the
												install page.
											</p>
											<Button
												onClick={() =>
													window.open(
														"https://www.delta-intkey.com/www/programs.htm",
														"_blank"
													)
												}
												className="min-h-[44px] touch-manipulation"
											>
												Download the CSIRO DELTA
												software
											</Button>
										</CardContent>
									</Card>
								</CardContent>
							</Card>

							{/* Tutorials Section */}
							<Card>
								<CardHeader>
									<CardTitle className="text-xl">
										Tutorials
									</CardTitle>
								</CardHeader>
								<CardContent>
									<ul className="space-y-3">
										<li>
											<a
												href="/help/keys/intkey_tutorial.pdf"
												target="_blank"
												rel="noopener noreferrer"
												className="text-blue-600 hover:text-blue-800 underline"
											>
												DELTA Intkey Tutorial
											</a>
										</li>
										<li>
											<a
												href="/help/keys/wagenera_guide.pdf"
												target="_blank"
												rel="noopener noreferrer"
												className="text-blue-600 hover:text-blue-800 underline"
											>
												Western Australian Genera and
												Families of Flowering Plants
												(WAGenera) Key User Guide
											</a>
										</li>
									</ul>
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

export default HelpKeysPage;
