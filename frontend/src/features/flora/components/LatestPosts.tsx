import { Separator } from "@/shared/components/ui/separator";
import { useInFocusPosts } from "../hooks/useInFocus";
import { PostCard } from "./PostCard";

// Landing-page feed of the most recent In Focus posts. Ordering is left to the
// backend, which returns posts newest first.
export const LatestPosts = () => {
	const { data, isLoading, isError } = useInFocusPosts();
	const posts = data?.results ?? [];

	return (
		<div>
			<div className="pb-12 pt-8">
				<Separator />
			</div>

			{isLoading && (
				<p className="text-muted-foreground">Loading posts…</p>
			)}

			{isError && (
				<p className="text-muted-foreground">
					Posts could not be loaded right now.
				</p>
			)}

			{!isLoading && !isError && (
				<div className="flex flex-col gap-8 md:grid md:grid-cols-2 xl:grid-cols-3">
					{posts.map((post) => (
						<PostCard key={post.id} post={post} />
					))}
				</div>
			)}
		</div>
	);
};

export default LatestPosts;
