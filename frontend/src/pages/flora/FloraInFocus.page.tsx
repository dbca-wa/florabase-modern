import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";

// Mock data - in production this would come from API
const mockPosts = [
	{
		id: 1,
		title: "Eucalyptus Species of Western Australia",
		subtitle: "A comprehensive guide to native eucalyptus",
		excerpt:
			"Discover the diverse world of Western Australian eucalyptus species, their unique characteristics, and ecological importance.",
		feature_image: "/images/eucalyptus-feature.jpg",
		published_date: "2024-01-15",
		updated_date: "2024-01-20",
		tags: [
			{ slug: "eucalyptus", name: "Eucalyptus" },
			{ slug: "trees", name: "Trees" },
		],
	},
	{
		id: 2,
		title: "Wildflower Season in the Southwest",
		subtitle: "Spring blooms across the region",
		excerpt:
			"The spectacular wildflower displays that make Western Australia famous around the world.",
		feature_image: null,
		published_date: "2024-01-10",
		updated_date: null,
		tags: [
			{ slug: "wildflowers", name: "Wildflowers" },
			{ slug: "spring", name: "Spring" },
		],
	},
	{
		id: 3,
		title: "Conservation Success Stories",
		subtitle: "Protecting rare and endangered species",
		excerpt:
			"Learn about the ongoing efforts to protect Western Australia's most vulnerable plant species.",
		feature_image: "/images/conservation-feature.jpg",
		published_date: "2024-01-05",
		updated_date: null,
		tags: [
			{ slug: "conservation", name: "Conservation" },
			{ slug: "endangered", name: "Endangered Species" },
		],
	},
];

const mockTags = [
	{ slug: "eucalyptus", description: "Eucalyptus", count: 15 },
	{ slug: "wildflowers", description: "Wildflowers", count: 23 },
	{ slug: "conservation", description: "Conservation", count: 8 },
	{ slug: "trees", description: "Trees", count: 12 },
	{ slug: "spring", description: "Spring", count: 6 },
	{ slug: "endangered", description: "Endangered Species", count: 4 },
];

const PostCard = ({ post }: { post: (typeof mockPosts)[0] }) => {
	const navigate = useNavigate();

	return (
		<Card className="mb-6 h-full">
			{post.feature_image ? (
				<img
					src={post.feature_image}
					className="w-full h-48 object-cover rounded-t-lg"
					alt="Post feature image"
					onError={(e) => {
						// Fallback to placeholder if image fails to load
						e.currentTarget.src =
							"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlPC90ZXh0Pjwvc3ZnPg==";
					}}
				/>
			) : (
				<img
					src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlPC90ZXh0Pjwvc3ZnPg=="
					className="w-full h-48 object-cover rounded-t-lg"
					alt="Placeholder feature image"
				/>
			)}
			<CardContent className="p-6">
				<CardTitle className="text-xl mb-2">{post.title}</CardTitle>
				{post.subtitle && (
					<h4 className="text-lg text-gray-600 mb-3">
						{post.subtitle}
					</h4>
				)}
				{post.excerpt && (
					<p className="text-gray-700 mb-4">{post.excerpt}</p>
				)}
				<Button
					onClick={() => navigate(`/in-focus/${post.id}`)}
					variant="outline"
					className="min-h-[44px] touch-manipulation mb-4"
				>
					Read
				</Button>
				{post.updated_date && (
					<p className="text-sm text-gray-500 mb-4">
						Updated: <span>{post.updated_date}</span>
					</p>
				)}
			</CardContent>
			<div className="px-6 pb-6 border-t pt-4">
				<div className="flex flex-wrap items-center justify-between gap-2">
					<span className="text-sm text-gray-500">
						{post.published_date}
					</span>
					{post.tags && post.tags.length > 0 && (
						<div className="flex flex-wrap gap-1">
							{post.tags.map((tag) => (
								<Badge
									key={tag.slug}
									variant="secondary"
									className="cursor-pointer touch-manipulation min-h-[32px]"
									onClick={() =>
										navigate(`/in-focus/tag/${tag.slug}`)
									}
								>
									#{tag.slug}
								</Badge>
							))}
						</div>
					)}
				</div>
			</div>
		</Card>
	);
};

const TagsSidebar = ({ selectedTag }: { selectedTag?: string }) => {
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
						variant={!selectedTag ? "default" : "ghost"}
						className={cn(
							"w-full justify-start min-h-[44px] touch-manipulation rounded-none",
							!selectedTag && "bg-primary text-primary-foreground"
						)}
					>
						All Items
					</Button>
					{mockTags.map((tag) => (
						<Button
							key={tag.slug}
							onClick={() =>
								navigate(`/in-focus/tag/${tag.slug}`)
							}
							variant={
								selectedTag === tag.slug ? "default" : "ghost"
							}
							className={cn(
								"w-full justify-between min-h-[44px] touch-manipulation rounded-none",
								selectedTag === tag.slug &&
									"bg-primary text-primary-foreground"
							)}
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

const FloraInFocusPage = () => {
	const [selectedTag, setSelectedTag] = useState<string | undefined>(
		undefined
	);

	return (
		<div className="container mx-auto px-4 py-6">
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
				{/* Main content - Mobile first: full width, then 3 columns on large screens */}
				<main id="main-content" className="lg:col-span-3">
					{/* Posts grid - Mobile first responsive */}
					<div
						className={cn(
							"grid grid-cols-1", // Mobile: 1 column
							"md:grid-cols-2", // Tablet: 2 columns
							"xl:grid-cols-3", // Desktop: 3 columns
							"gap-6"
						)}
					>
						{mockPosts.map((post) => (
							<PostCard key={post.id} post={post} />
						))}
					</div>
				</main>

				{/* Sidebar - Mobile first: full width below content, then 1 column on large screens */}
				<div className="lg:col-span-1">
					<TagsSidebar selectedTag={selectedTag} />
				</div>
			</div>
		</div>
	);
};

export default FloraInFocusPage;
