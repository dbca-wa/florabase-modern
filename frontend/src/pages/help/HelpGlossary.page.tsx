import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";

// Mock glossary data - in production this would come from an API
const mockGlossaryTerms = [
	{
		id: "abaxial",
		term: "abaxial",
		definition:
			"away from the axis, referring to the surface of an organ that is furthest from the axis in bud.",
		crossRefs: ["adaxial"],
		letter: "A",
	},
	{
		id: "abscission",
		term: "abscission",
		definition:
			"the normal shedding from a plant of an organ that is mature or aged.",
		note: "adj. abscissile",
		letter: "A",
	},
	{
		id: "acaulescent",
		term: "acaulescent",
		definition:
			"without a stem, or with stem so short that the leaves appear basal",
		letter: "A",
	},
	{
		id: "achene",
		term: "achene",
		definition:
			"a dry, 1-seeded, indehiscent fruit formed from a superior ovary of one carpel. Used to describe the fruit of the Asteraceae formed from an inferior ovary, following the definition given by De Candolle; equivalent to the term cypsela",
		letter: "A",
	},
	{
		id: "actinomorphic",
		term: "actinomorphic",
		definition:
			"having radially arranged floral segments which are more or less equal in size and shape, referring to a flower, calyx or corolla.",
		crossRefs: ["zygomorphic"],
		letter: "A",
	},
	{
		id: "zygomorphic",
		term: "zygomorphic",
		definition:
			"having only one plane of symmetry, usually the vertical plane, referring to a flower, calyx or corolla.",
		crossRefs: ["actinomorphic"],
		letter: "Z",
	},
];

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
		active: true,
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

const AlphabetNavigation = ({
	currentLetter,
	onLetterSelect,
}: {
	currentLetter: string;
	onLetterSelect: (letter: string) => void;
}) => {
	const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
	const availableLetters = [
		"A",
		"B",
		"C",
		"D",
		"E",
		"F",
		"G",
		"H",
		"I",
		"J",
		"K",
		"L",
		"M",
		"N",
		"O",
		"P",
		"Q",
		"R",
		"S",
		"T",
		"U",
		"V",
		"W",
		"X",
		"Z",
	];

	return (
		<Card className="mb-6">
			<CardHeader>
				<CardTitle className="text-lg">Browse by Letter</CardTitle>
			</CardHeader>
			<CardContent>
				<div
					className={cn(
						"grid grid-cols-6 gap-1", // Mobile: 6 columns
						"sm:grid-cols-8", // Tablet: 8 columns
						"lg:grid-cols-13" // Desktop: 13 columns
					)}
				>
					{alphabet.map((letter) => (
						<Button
							key={letter}
							variant={
								currentLetter === letter ? "default" : "outline"
							}
							onClick={() => onLetterSelect(letter)}
							disabled={!availableLetters.includes(letter)}
							className="min-h-[44px] min-w-[44px] touch-manipulation text-sm p-2"
						>
							{letter}
						</Button>
					))}
				</div>
			</CardContent>
		</Card>
	);
};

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

const GlossaryTerm = ({ term }: { term: (typeof mockGlossaryTerms)[0] }) => {
	const navigate = useNavigate();

	return (
		<div className="border-b border-gray-200 pb-4 mb-4 last:border-b-0">
			<dt className="font-semibold text-gray-900 mb-2" id={term.id}>
				{term.term}
			</dt>
			<dd className="text-gray-700 leading-relaxed">
				{term.definition}
				{term.note && (
					<span className="italic text-gray-600 ml-2">
						{term.note}
					</span>
				)}
				{term.crossRefs && term.crossRefs.length > 0 && (
					<span className="ml-2">
						<em className="text-gray-600">cf.</em>{" "}
						{term.crossRefs.map((ref, index) => (
							<span key={ref}>
								<Button
									variant="link"
									onClick={() => {
										const element =
											document.getElementById(ref);
										element?.scrollIntoView({
											behavior: "smooth",
										});
									}}
									className="p-0 h-auto text-blue-600 underline touch-manipulation"
								>
									{ref}
								</Button>
								{index < term.crossRefs!.length - 1 && ", "}
							</span>
						))}
					</span>
				)}
			</dd>
		</div>
	);
};

const HelpGlossaryPage = () => {
	const [currentLetter, setCurrentLetter] = useState("A");
	const [searchTerm, setSearchTerm] = useState("");
	const [filteredTerms, setFilteredTerms] = useState(mockGlossaryTerms);

	// Filter terms based on search and selected letter
	useEffect(() => {
		let filtered = mockGlossaryTerms;

		if (searchTerm) {
			filtered = filtered.filter(
				(term) =>
					term.term
						.toLowerCase()
						.includes(searchTerm.toLowerCase()) ||
					term.definition
						.toLowerCase()
						.includes(searchTerm.toLowerCase())
			);
		} else {
			filtered = filtered.filter((term) => term.letter === currentLetter);
		}

		setFilteredTerms(filtered);
	}, [searchTerm, currentLetter]);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-6">
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content */}
					<div className="lg:col-span-3">
						<div className="space-y-6">
							{/* Introduction */}
							<div>
								<p className="text-lg font-light leading-relaxed mb-6">
									Sourced from the following Western
									Australian Herbarium publications: Flora of
									the Perth Region, Parts I and II (1987),
									Flora of the Kimberley (1992) and The
									Western Australian Flora - A Descriptive
									Catalogue (2000).
								</p>
							</div>

							{/* Search */}
							<Card>
								<CardHeader>
									<CardTitle className="text-lg">
										Search Glossary
									</CardTitle>
								</CardHeader>
								<CardContent>
									<Input
										type="search"
										placeholder="Search terms and definitions..."
										value={searchTerm}
										onChange={(e) =>
											setSearchTerm(e.target.value)
										}
										className="min-h-[44px] touch-manipulation"
									/>
								</CardContent>
							</Card>

							{/* Alphabet Navigation */}
							<AlphabetNavigation
								currentLetter={currentLetter}
								onLetterSelect={setCurrentLetter}
							/>

							{/* Glossary Terms */}
							<Card>
								<CardHeader className="flex flex-row items-center justify-between">
									<CardTitle className="text-xl">
										{searchTerm
											? `Search Results for "${searchTerm}"`
											: `Letter ${currentLetter}`}
									</CardTitle>
									<Button
										variant="outline"
										size="sm"
										onClick={scrollToTop}
										className="min-h-[44px] touch-manipulation"
									>
										↑ Top
									</Button>
								</CardHeader>
								<CardContent>
									{filteredTerms.length > 0 ? (
										<dl className="space-y-4">
											{filteredTerms.map((term) => (
												<GlossaryTerm
													key={term.id}
													term={term}
												/>
											))}
										</dl>
									) : (
										<div className="text-center py-12">
											<p className="text-gray-500 text-lg mb-4">
												{searchTerm
													? `No terms found matching "${searchTerm}"`
													: `No terms found for letter "${currentLetter}"`}
											</p>
											{searchTerm && (
												<Button
													variant="outline"
													onClick={() =>
														setSearchTerm("")
													}
													className="min-h-[44px] touch-manipulation"
												>
													Clear Search
												</Button>
											)}
										</div>
									)}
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

export default HelpGlossaryPage;
