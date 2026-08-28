import type { Project } from "@/shared/types";
import { cn } from "@/shared/utils";
import { useProjects } from "@/features/flora";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";

const ProjectCard = ({ project }: { project: Project }) => (
	<Card className="h-full">
		<CardHeader>
			<CardTitle className="text-xl">
				{project.title}
				{project.subtitle && (
					<span className="block text-base font-normal text-gray-600 mt-1">
						{project.subtitle}
					</span>
				)}
			</CardTitle>
		</CardHeader>
		{project.description && (
			<CardContent>
				<p className="text-gray-700">{project.description}</p>
			</CardContent>
		)}
	</Card>
);

const FloraProjectsPage = () => {
	const { data: projects, isLoading, isError } = useProjects();

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div>
					<p className="text-lg font-light leading-relaxed">
						The Western Australian Herbarium, a part of the
						Department of Biodiversity, Conservation and Attractions'
						Biodiversity and Conservation Science, leads or
						collaborates in a range of projects, with the community,
						state or federal government agencies. Many of them adopt
						FloraBase as their 'portal' to the biodiversity
						information they collect and analyse.
					</p>
				</div>

				{isLoading && (
					<p className="text-muted-foreground">Loading projects…</p>
				)}

				{isError && (
					<p className="text-muted-foreground">
						Projects could not be loaded right now.
					</p>
				)}

				{!isLoading && !isError && (projects?.length ?? 0) === 0 && (
					<p className="text-muted-foreground">
						There are no projects to show.
					</p>
				)}

				{!isLoading && !isError && (projects?.length ?? 0) > 0 && (
					<div
						className={cn("grid grid-cols-1 gap-6", "lg:grid-cols-2")}
					>
						{projects?.map((project) => (
							<ProjectCard key={project.slug} project={project} />
						))}
					</div>
				)}
			</main>
		</div>
	);
};

export default FloraProjectsPage;
