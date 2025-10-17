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
		active: true,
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

const TableOfContents = () => {
	const scrollToSection = (id: string) => {
		const element = document.getElementById(id);
		element?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<Card className="mb-6">
			<CardHeader>
				<CardTitle className="text-lg">Contents</CardTitle>
			</CardHeader>
			<CardContent>
				<div
					className={cn(
						"grid grid-cols-1 gap-2", // Mobile: 1 column
						"sm:grid-cols-2", // Tablet: 2 columns
						"lg:grid-cols-4" // Desktop: 4 columns
					)}
				>
					{[
						{ id: "privacy", title: "Privacy" },
						{ id: "copyright", title: "Copyright" },
						{ id: "linking", title: "Linking" },
						{ id: "misuse", title: "Misuse" },
						{ id: "disclaimer", title: "Disclaimer" },
					].map((item) => (
						<Button
							key={item.id}
							variant="outline"
							onClick={() => scrollToSection(item.id)}
							className="min-h-[44px] touch-manipulation"
						>
							{item.title}
						</Button>
					))}
				</div>
			</CardContent>
		</Card>
	);
};

const HelpCopyrightPage = () => {
	const navigate = useNavigate();

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content */}
					<div className="lg:col-span-3">
						<div className="space-y-8">
							{/* Table of Contents */}
							<TableOfContents />

							{/* Privacy Section */}
							<Card id="privacy">
								<CardHeader>
									<CardTitle className="text-xl">
										Privacy
									</CardTitle>
								</CardHeader>
								<CardContent className="prose max-w-none space-y-4">
									<p>
										We use Plausible Analytics to store and
										manage FloraBase's usage data. Plausible
										Analytics stores information about your
										use of FloraBase according to its{" "}
										<a
											href="https://plausible.io/data-policy"
											target="_blank"
											rel="noopener noreferrer"
											className="text-blue-600 hover:text-blue-800 underline"
										>
											data policy
										</a>
										. This data policy outlines the exact
										statistics being tracked, but please
										note that your personal data is not
										collected, and you cannot be tracked
										across the Internet through this
										service.
									</p>
									<p>
										The statistics tracked by Plausible
										Analytics are given to every web server
										you visit on the Internet, and we are no
										different. They tell us what areas of
										FloraBase are popular or unpopular and
										allow us to improve the site over time
										to better meet your needs. Users can be
										identified by site username in our
										server logs, but these are not tracked
										by Plausible Analytics.
									</p>
									<p>
										If you have an account with us, we ask
										you to provide more information to us so
										that we can contact you, and also to
										allow you to retrieve your account in
										the event you forget your password. The
										information we collect is listed on the{" "}
										<Button
											variant="link"
											onClick={() => navigate("/signup")}
											className="p-0 h-auto text-blue-600 underline touch-manipulation"
										>
											Sign Up
										</Button>{" "}
										form. Information that is sensitive,
										particularly your password, your secret
										question and your secret answer are all
										stored in a manner that makes them
										prohibitively difficult to read even
										with direct access to the database. This
										information will be used only for the
										purpose for which you have provided it,
										including to communicate with you by
										email. We currently use Mailchimp to
										manage our email mailing list, and we
										may occasionally send you communications
										by email. Your e-mail address and other
										personal details are confidential. We
										will not use or disclose them to any
										third party except for the purpose of
										managing our communications with you,
										nor will you get any unsolicited bulk
										e-mail (also known as "spam") with any
										commercial offers, advertisements or
										newsletters.
									</p>
									<p>
										Information sent to FloraBase via e-mail
										or via feedback forms on this site will
										be retained in a directly readable
										format for only as long as is necessary
										to maintain a business relationship with
										you. Such correspondence will be
										retained in an archival format for
										future reference in accordance with the{" "}
										<a
											href="https://www.wa.gov.au/organisation/state-records-office-of-western-australia/state-information-management"
											target="_blank"
											rel="noopener noreferrer"
											className="text-blue-600 hover:text-blue-800 underline"
										>
											<em>
												Western Australian State Records
												Act
											</em>
										</a>{" "}
										(2000) and the Department's{" "}
										<em>Record Management Procedures</em>.
										It will not be passed to third parties
										without approval by the sender.
									</p>
									<p>
										FloraBase uses local storage to
										implement some aspects of its user
										interface, and our use of these follows
										the same general guidelines above.
									</p>
									<p>
										This Privacy Statement was updated on{" "}
										<strong>
											{new Date().toLocaleDateString(
												"en-AU",
												{
													day: "numeric",
													month: "long",
													year: "numeric",
												}
											)}
										</strong>
										.
									</p>
								</CardContent>
							</Card>

							{/* Copyright Section */}
							<Card id="copyright">
								<CardHeader>
									<CardTitle className="text-xl">
										Copyright
									</CardTitle>
								</CardHeader>
								<CardContent className="prose max-w-none space-y-6">
									<p>
										Publication or other use of information
										from FloraBase is unauthorised unless
										that use conforms to the policy set out
										below.
									</p>

									<div>
										<h3 className="text-lg font-semibold mb-4">
											"Fair use" guidelines for the
											reproduction of FloraBase
											information
										</h3>
										<p className="mb-4">
											If your project or interest in
											re-using FloraBase information
											conforms to the following "fair use"
											guidelines you do{" "}
											<strong>not</strong> need to ask our
											permission.
										</p>
										<ul className="list-disc list-inside space-y-2 ml-4">
											<li>
												It has a demonstrable benefit to
												conservation of the Western
												Australian biota;
											</li>
											<li>
												The information will be used in
												a non-profit manner, e.g. a
												report/assignment/thesis/software
												for an educational institution,
												or similar materials within
												Government;
											</li>
											<li>
												For{" "}
												<strong>
													descriptive text
												</strong>{" "}
												up to ten species fact pages of
												text, and for{" "}
												<strong>images</strong>{" "}
												(including photographs and maps)
												up to three images, will be used
												in the whole project;
											</li>
											<li>
												The information will be used in
												a commercial setting{" "}
												<strong>but</strong> it does not
												form a substantial part of the
												final document, i.e. it is for a
												minor illustrative purpose;
											</li>
											<li>
												The images will be used as-is —
												cropping is not permitted;
											</li>
											<li>
												The information will not be used
												in a web site. Direct use in
												external web sites is not
												permitted. See{" "}
												<Button
													variant="link"
													onClick={() => {
														const element =
															document.getElementById(
																"linking"
															);
														element?.scrollIntoView(
															{
																behavior:
																	"smooth",
															}
														);
													}}
													className="p-0 h-auto text-blue-600 underline touch-manipulation"
												>
													our policy on linking
												</Button>{" "}
												for more information;
											</li>
											<li>
												A complete citation of FloraBase
												(as noted in the footer of every
												page) should appear in your
												materials;
											</li>
											<li>
												<p className="mb-2">
													The contributor of each map,
													photograph and textual item
													should be acknowledged, the
													following examples set out
													the preferred wording. The
													acknowledgement should
													appear underneath the item:
												</p>

												<div className="ml-4 space-y-4">
													<div>
														<h4 className="font-semibold text-base mb-2">
															For photographs
														</h4>
														<blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-700">
															"Photography by C.
															Hortin & J. Hooper.
															Image used with the
															permission of the
															Western Australian
															Herbarium,
															Department of
															Biodiversity,
															Conservation and
															Attractions
															(florabase.dbca.wa.gov.au/help/copyright).
															Accessed on{" "}
															{new Date().toLocaleDateString(
																"en-AU",
																{
																	day: "numeric",
																	month: "long",
																	year: "numeric",
																}
															)}
															."
														</blockquote>
													</div>

													<div>
														<h4 className="font-semibold text-base mb-2">
															For maps
														</h4>
														<blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-700">
															"Image used with the
															permission of the
															Western Australian
															Herbarium,
															Department of
															Biodiversity,
															Conservation and
															Attractions
															(florabase.dbca.wa.gov.au/help/copyright).
															Accessed on{" "}
															{new Date().toLocaleDateString(
																"en-AU",
																{
																	day: "numeric",
																	month: "long",
																	year: "numeric",
																}
															)}
															."
														</blockquote>
													</div>

													<div>
														<h4 className="font-semibold text-base mb-2">
															For descriptive text
														</h4>
														<blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-700">
															"Descriptions by the
															Western Australian
															Herbarium,
															Department of
															Biodiversity,
															Conservation and
															Attractions. Text
															used with permission
															(florabase.dbca.wa.gov.au/help/copyright).
															Accessed on{" "}
															{new Date().toLocaleDateString(
																"en-AU",
																{
																	day: "numeric",
																	month: "long",
																	year: "numeric",
																}
															)}
															."
														</blockquote>
													</div>

													<p className="text-sm text-gray-600">
														The current date is
														included so that users
														of your information can
														see when it was printed,
														and return to FloraBase
														for the most up-to-date
														information. Reload this
														page if the current date
														is not shown.
													</p>
												</div>
											</li>
										</ul>
									</div>

									<div>
										<h3 className="text-lg font-semibold mb-4">
											Guidelines for other uses of
											FloraBase information
										</h3>
										<p className="mb-4">
											When a project does not fit the
											"fair use" guidelines (above),
											written permission must be obtained
											from the Western Australian
											Herbarium, Department of
											Biodiversity, Conservation and
											Attractions. Written permission
											should contain the following
											information. The request should be
											received (and acknowledged by
											Herbarium staff) a month before the
											project's deadline:
										</p>
										<ul className="list-disc list-inside space-y-2 ml-4 mb-4">
											<li>
												A request is made in writing
												stating the following
												information:
												<ul className="list-disc list-inside ml-6 mt-2 space-y-1">
													<li>
														Contact details for the
														project officer;
													</li>
													<li>
														The project's title and
														goals;
													</li>
													<li>
														The project's deadline;
													</li>
													<li>
														The size, format and
														type of presentation for
														the project, for
														example: A4 printed
														posters;
													</li>
													<li>
														The type of information
														being requested;
													</li>
													<li>
														A list of species for
														which information is
														requested.
													</li>
												</ul>
											</li>
											<li>
												Postal address:
												<br />
												<address className="ml-4 mt-2 not-italic">
													<strong>
														Western Australian
														Herbarium
													</strong>
													,<br />
													Locked Bag 104,
													<br />
													Bentley Delivery Centre, WA
													6983
													<br />
													Australia
												</address>
											</li>
											<li>
												Email can be sent using our{" "}
												<a
													href="mailto:florabase@dbca.wa.gov.au?subject=Copyright Permission Request"
													className="text-blue-600 hover:text-blue-800 underline"
												>
													copyright permission form
												</a>
												.
											</li>
										</ul>
										<p>
											<strong>Note:</strong> We do not
											provide access to high resolution
											source images as most of those in
											our collection were donated on the
											proviso that they only be used in
											FloraBase. To avoid complications
											associated with this and to enable
											requests to be processed relatively
											quickly, we provide contact details
											for those photographers whose
											details we have on file and that
											have taken a photo of the requested
											species. It is then up to the
											project officer to make arrangements
											with the photographer for access to
											the image and any payment that may
											be requested.
										</p>
									</div>
								</CardContent>
							</Card>

							{/* Linking Section */}
							<Card id="linking">
								<CardHeader>
									<CardTitle className="text-xl">
										Linking
									</CardTitle>
								</CardHeader>
								<CardContent className="prose max-w-none space-y-4">
									<p>
										Links between web sites are the major
										determining factor for how visible a
										site is to the general public. We seek
										to enhance our interaction with other
										sites wherever possible so that both
										FloraBase and external sites benefit
										from the visibility generated in search
										engines.
									</p>
									<ul className="list-disc list-inside space-y-2 ml-4">
										<li>
											Links to FloraBase from external
											sites are welcomed, including pages
											representing the result of small- to
											medium-sized searches. These should
											be constructed using the &lt;a&gt;
											tag;
										</li>
										<li>
											It is <strong>not</strong>{" "}
											considered appropriate to:
											<ul className="list-disc list-inside ml-6 mt-2 space-y-1">
												<li>
													Link directly to a
													photograph or map file by
													determining its URL and
													using it to embed the asset
													in an external site;
												</li>
												<li>
													Copy photograph or map files
													from the FloraBase server
													with the aim of serving
													those assets from an
													external site;
												</li>
												<li>
													Embed a portion of FloraBase
													in a HTML frame.
												</li>
											</ul>
										</li>
									</ul>
								</CardContent>
							</Card>

							{/* Misuse Section */}
							<Card id="misuse">
								<CardHeader>
									<CardTitle className="text-xl">
										Misuse
									</CardTitle>
								</CardHeader>
								<CardContent className="prose max-w-none">
									<p>
										It is against the terms of use of this
										site to send specially-constructed
										requests to attempt to gain control of
										the server. Use of the site is logged
										and server logs will be handed to
										authorities if requested.
									</p>
								</CardContent>
							</Card>

							{/* Disclaimer Section */}
							<Card id="disclaimer">
								<CardHeader>
									<CardTitle className="text-xl">
										Disclaimer
									</CardTitle>
								</CardHeader>
								<CardContent className="prose max-w-none space-y-4">
									<p>
										The data presented in FloraBase is
										generally the most current and
										authoritative scientific information
										available on the taxonomy of the West
										Australian flora. The Western Australian
										Herbarium, updates name and specimen
										records daily, while images and
										descriptive text are maintained and
										updated regularly.
									</p>
									<p>
										While we aim to ensure that the
										information in our databases is
										validated on entry, maintained, updated
										and corrected, errors can still occur,
										so please read the Disclaimer of
										Liability below. Additionally, the
										absence of a record should not be taken
										to mean flora is necessarily absent from
										an area.
									</p>
									<p>
										The most common significant errors will
										be the mis-identification of specimens
										and incorrect geocodes, and together
										with missing data will be most apparent
										when inspecting the distribution maps
										generated from our specimen database.
									</p>
									<p>
										Other inconsistencies may occur due to
										the process of taxonomic change and may
										be apparent particularly in the
										descriptive information for recently
										re-circumscribed taxa. However, core
										descriptive data for every taxon is
										maintained, and we believe our current
										systems are a major improvement on the
										static nature of books.
									</p>
									<p>
										We encourage FloraBase users to notify
										us of errors they have found, or
										contribute vouchered specimens where
										gaps in our documentation of species
										distributions are obvious to them.
									</p>
									<p>
										There is a link to a correction form on
										each search results page. Please send us
										any comments about the information
										presented via these correction forms.
									</p>
									<p>
										The Convention on Biological Diversity
										noted the need to make biodiversity data
										available despite the presence of
										imperfections, rather than holding back
										information until more polished products
										were completed. We support this view and
										therefore make these datasets available
										in their present form as a reference
										service for users.
									</p>
									<p>
										<strong>
											DISCLAIMER OF LIABILITY:
										</strong>{" "}
										No guarantees or warranty, expressed or
										implied, including warranties of
										merchantability and fitness for a
										particular purpose, are made as to the
										currency, accuracy, quality,
										completeness, availability or usefulness
										of data, information, apparatus,
										product, or process disclosed, provided
										through this service, and no
										responsibility or legal liability is
										assumed for any damages or inconvenience
										arising from its use.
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

export default HelpCopyrightPage;
