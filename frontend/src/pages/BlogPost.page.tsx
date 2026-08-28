import { useParams, useNavigate } from "react-router";
import { useInFocusPost } from "@/features/flora";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

const formatDisplayDate = (isoDate: string): string => {
	const date = new Date(isoDate);
	if (Number.isNaN(date.getTime())) return isoDate;
	return date.toLocaleDateString("en-AU", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
};

const BlogPostPage = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const { data: post, isLoading, isError } = useInFocusPost(id);

	if (isLoading) {
		return (
			<div className="container mx-auto px-4 py-6">
				<p className="text-muted-foreground">Loading post…</p>
			</div>
		);
	}

	if (isError || !post) {
		return (
			<div className="container mx-auto px-4 py-6">
				<Alert>
					<AlertDescription>
						<h4 className="font-semibold mb-2">Post not found</h4>
						<p className="mb-4">
							The requested feature post could not be found.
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
			<main id="main-content" className="max-w-3xl mx-auto">
				<nav className="mb-6">
					<Button
						onClick={() => navigate("/in-focus")}
						variant="outline"
						className="min-h-[44px] touch-manipulation"
					>
						Back to In Focus
					</Button>
				</nav>

				<Card>
					<CardContent className="p-6">
						<article className="prose prose-lg max-w-none">
							<h1>{post.title}</h1>
							{post.subtitle && (
								<h2 className="text-gray-600">
									{post.subtitle}
								</h2>
							)}
							{post.feature_image && (
								<img
									src={post.feature_image}
									alt={post.title}
									className="w-full rounded"
								/>
							)}
							{post.body ? (
								<p>{post.body}</p>
							) : (
								<p>{post.excerpt}</p>
							)}
						</article>
					</CardContent>
				</Card>

				<div className="mt-6 pt-4 border-t">
					<p className="text-sm text-gray-500">
						Published: {formatDisplayDate(post.published_date)}
					</p>
				</div>
			</main>
		</div>
	);
};

export default BlogPostPage;
