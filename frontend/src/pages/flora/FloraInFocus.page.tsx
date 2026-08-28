import { cn } from "@/shared/utils";
import { PostCard, useInFocusPosts } from "@/features/flora";

const FloraInFocusPage = () => {
	const { data, isLoading, isError } = useInFocusPosts();
	const posts = data?.results ?? [];

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content">
				{isLoading && (
					<p className="text-muted-foreground">Loading posts…</p>
				)}

				{isError && (
					<p className="text-muted-foreground">
						Posts could not be loaded right now.
					</p>
				)}

				{!isLoading && !isError && posts.length === 0 && (
					<p className="text-muted-foreground">
						There are no feature posts to show.
					</p>
				)}

				{!isLoading && !isError && posts.length > 0 && (
					<div
						className={cn(
							"grid grid-cols-1",
							"md:grid-cols-2",
							"xl:grid-cols-3",
							"gap-6"
						)}
					>
						{posts.map((post) => (
							<PostCard key={post.id} post={post} />
						))}
					</div>
				)}
			</main>
		</div>
	);
};

export default FloraInFocusPage;
