import { useParams, useNavigate } from "react-router-dom";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

// Mock data - in production this would come from API
const mockPost = {
	id: 1,
	title: "Eucalyptus Species of Western Australia",
	subtitle: "A comprehensive guide to native eucalyptus",
	html: `
		<div class="mb-4">
			<img src="/images/eucalyptus-hero.jpg" class="w-full rounded mb-3" alt="Eucalyptus forest" style="height: 300px; object-fit: cover;" />
		</div>
		<p class="text-lg font-light mb-4">Western Australia is home to over 600 species of Eucalyptus, making it one of the most diverse regions for these iconic Australian trees.</p>
		
		<h2 class="text-2xl font-semibold mt-6 mb-4">Distribution and Habitat</h2>
		<p class="mb-4">Eucalyptus species in Western Australia occupy a wide range of habitats, from the tall forests of the southwest to the arid woodlands of the interior. Each species has adapted to specific environmental conditions, creating a remarkable diversity of forms and ecological niches.</p>
		
		<h3 class="text-xl font-semibold mt-5 mb-3">Forest Giants</h3>
		<p class="mb-4">The towering <em>Eucalyptus diversicolor</em> (Karri) and <em>Eucalyptus marginata</em> (Jarrah) dominate the southwest forests, reaching heights of over 60 meters. These species are not only ecologically important but also economically significant for sustainable timber production.</p>
		
		<h3 class="text-xl font-semibold mt-5 mb-3">Woodland Species</h3>
		<p class="mb-4">In the drier regions, species like <em>Eucalyptus salmonophloia</em> (Salmon Gum) and <em>Eucalyptus wandoo</em> (Wandoo) form open woodlands that support diverse understory communities.</p>
		
		<h2 class="text-2xl font-semibold mt-6 mb-4">Conservation Challenges</h2>
		<p class="mb-4">Many eucalyptus species face threats from habitat clearing, climate change, and invasive species. Conservation efforts focus on protecting critical habitats and maintaining genetic diversity within populations.</p>
	`,
	tags: [
		{ slug: "eucalyptus", name: "Eucalyptus" },
		{ slug: "trees", name: "Trees" },
		{ slug: "conservation", name: "Conservation" },
	],
	published_date: "2024-01-15",
	updated_date: "2024-01-20",
};

const mockTags = [
	{ slug: "eucalyptus", description: "Eucalyptus", count: 15 },
	{ slug: "wildflowers", description: "Wildflowers", count: 23 },
	{ slug: "conservation", description: "Conservation", count: 8 },
	{ slug: "trees", description: "Trees", count: 12 },
	{ slug: "spring", description: "Spring", count: 6 },
	{ slug: "endangered", description: "Endangered Species", count: 4 },
];

const TagsSidebar = () => {
	const navigate = useNavigate();

	return (
		<Card>
			<CardHeader>
				<CardTitle>Tags</CardTitle>
			</CardHeader>
			<CardContent className="p-0">
				<div className="space-y-1">
					<Button
						onClick={() => navigate("/in-focus")}
						variant="ghost"
						className="w-full justify-start min-h-[44px] touch-manipulation rounded-none"
					>
						All Items
					</Button>
					{mockTags.map((tag) => (
						<Button
							key={tag.slug}
							onClick={() =>
								navigate(`/in-focus/tag/${tag.slug}`)
							}
							variant="ghost"
							className="w-full justify-between min-h-[44px] touch-manipulation rounded-none"
						>
							<span>{tag.description}</span>
							<Badge variant="outline" className="ml-2">
								{tag.count}
							</Badge>
						</Button>
					))}
				</div>
			</CardContent>
		</Card>
	);
};

const BlogPostPage = () => {
	const { id } = useParams();
	const navigate = useNavigate();

	// In production, you would fetch the post based on the ID
	// For now, we'll use mock data
	const post = mockPost;

	if (!post) {
		return (
			<div className="container mx-auto px-4 py-6">
				<Alert>
					<AlertDescription>
						<h4 className="font-semibold mb-2">Post not found</h4>
						<p className="mb-4">
							The requested blog post could not be found.
						</p>
						<Button
							onClick={() => navigate("/in-focus")}
							className="min-h-[44px] touch-manipulation"
						>
							Back to In Focus
						</Button>
					</AlertDescription>
				</Alert>
			</div>
		);
	}

	return (
		<div className="container mx-auto px-4 py-6">
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
				{/* Main content - Mobile first: full width, then 3 columns on large screens */}
				<main id="main-content" className="lg:col-span-3">
					{/* Back navigation */}
					<nav className="mb-6">
						<Button
							onClick={() => navigate("/in-focus")}
							variant="outline"
							className="min-h-[44px] touch-manipulation"
						>
							← Back to In Focus
						</Button>
					</nav>

					{/* Post tags */}
					{post.tags && post.tags.length > 0 && (
						<div className="mb-6">
							<div className="flex flex-wrap gap-2">
								{post.tags.map((tag) => (
									<Badge
										key={tag.slug}
										variant="secondary"
										className="cursor-pointer touch-manipulation min-h-[32px]"
										onClick={() =>
											navigate(
												`/in-focus/tag/${tag.slug}`
											)
										}
									>
										{tag.name}
									</Badge>
								))}
							</div>
						</div>
					)}

					{/* Post content */}
					<Card>
						<CardContent className="p-6">
							<article
								className="prose prose-lg max-w-none"
								dangerouslySetInnerHTML={{ __html: post.html }}
							/>
						</CardContent>
					</Card>

					{/* Post metadata */}
					<div className="mt-6 pt-4 border-t">
						<p className="text-sm text-gray-500">
							Published: {post.published_date}
							{post.updated_date && (
								<span> • Updated: {post.updated_date}</span>
							)}
						</p>
					</div>

					{/* Did you know section */}
					<Alert className="mt-6">
						<AlertDescription>
							<h4 className="font-semibold mb-2">
								Did you know?
							</h4>
							<p className="mb-0">
								Western Australia contains approximately 75% of
								all known eucalyptus species, despite covering
								only about one-third of the continent.
							</p>
						</AlertDescription>
					</Alert>
				</main>

				{/* Sidebar - Mobile first: full width below content, then 1 column on large screens */}
				<div className="lg:col-span-1">
					<TagsSidebar />
				</div>
			</div>
		</div>
	);
};

export default BlogPostPage;
