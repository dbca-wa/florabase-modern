import { useNavigate } from "react-router-dom";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";

const ProjectCard = ({
	title,
	subtitle,
	description,
	link,
	linkText = "Learn More",
}: {
	title: string;
	subtitle?: string;
	description: string;
	link: string;
	linkText?: string;
}) => {
	const navigate = useNavigate();

	return (
		<Card className="h-full">
			<CardHeader>
				<CardTitle className="text-xl">
					{title}
					{subtitle && (
						<span className="block text-base font-normal text-gray-600 mt-1">
							{subtitle}
						</span>
					)}
				</CardTitle>
			</CardHeader>
			<CardContent>
				<p className="text-gray-700 mb-4">{description}</p>
				<Button
					onClick={() => navigate(link)}
					className="min-h-[44px] touch-manipulation"
				>
					{linkText}
				</Button>
			</CardContent>
		</Card>
	);
};

const FloraProjectsPage = () => {
	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				{/* Introduction */}
				<div>
					<p className="text-lg font-light leading-relaxed">
						The Western Australian Herbarium, a part of the
						Department of Biodiversity, Conservation and
						Attractions' Biodiversity and Conservation Science,
						leads or collaborates in a range of projects, with the
						community, state or federal government agencies. Many of
						them adopt FloraBase as their 'portal' to the
						biodiversity information they collect and analyse. They
						include:
					</p>
				</div>

				{/* Projects Grid - Mobile first: 1 column, then 2 columns on larger screens */}
				<div
					className={cn(
						"grid grid-cols-1 gap-6", // Mobile: 1 column
						"lg:grid-cols-2" // Desktop: 2 columns
					)}
				>
					<ProjectCard
						title="Brixton Street Field Herbarium"
						subtitle="A flora identification tool for managers of seasonal clay-based wetlands"
						description="The Brixton Street Field Herbarium project is part of the continued documentation of the flora of these critically endangered wetlands and associated woodlands. Knowledge and understanding of their exceptionally diverse flora underpins effective protection, management and restoration of seasonal wetlands."
						link="/projects/brixton/"
						linkText="Visit Brixton Street Project"
					/>

					<ProjectCard
						title="Swan Weeds"
						subtitle="Information on the Swan Region's major environmental weeds"
						description="Environmental weeds pose a serious threat to the rich natural biodiversity of the Swan Region in Western Australia. Swan Weeds is a database developed to provide accessible information on the most problematic environmental weeds in the region."
						link="/projects/swanweeds/"
						linkText="Visit Swan Weeds"
					/>
				</div>

				{/* Detailed Swan Weeds Information */}
				<Card>
					<CardHeader>
						<CardTitle>About Swan Weeds</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<p>
							Swan Weeds provides web-based delivery of
							information on the biology and management of
							environmental weeds which are problematic in Western
							Australia, with particular emphasis on those species
							occurring on the Swan Coastal Plain and Darling
							Scarp and Plateau (the Jarrah Forest IBRA Region).
						</p>

						<p>
							The database is a collaboration involving the
							Department's Western Australian Herbarium, our Urban
							Nature Program and the 2006–2008 Invasive Species
							Project administered by the Perth Region NRM
							(formerly the Swan Catchment Council). The latter
							project has been funded through the Commonwealth
							Government's Natural Heritage Trust program.
						</p>

						<p>
							Production of the grass and herbaceous species
							management notes has been funded by the Department
							as a Specific Nature Conservation Project. This
							forms part of a $4.75 million targeted investment by
							DEC over 2009–10 to implement projects for the
							conservation of Western Australia's native plants,
							animals and ecosystems.
						</p>
					</CardContent>
				</Card>

				{/* Call to Action */}
				<Card className="bg-gray-50">
					<CardContent className="text-center py-8">
						<CardTitle className="mb-4">
							Interested in Collaboration?
						</CardTitle>
						<p className="text-gray-600 mb-6">
							The Western Australian Herbarium welcomes
							collaboration on biodiversity research and
							conservation projects.
						</p>
						<Button
							onClick={() =>
								window.open("/help/contact", "_blank")
							}
							variant="outline"
							className="min-h-[44px] touch-manipulation"
						>
							Contact Us
						</Button>
					</CardContent>
				</Card>
			</main>
		</div>
	);
};

export default FloraProjectsPage;
