import type { InFocusListParams } from "@/shared/types";
import { useInFocusPosts } from "../hooks/useInFocus";
import { PostCard } from "./PostCard";

/** Grid of In Focus post cards, one to three columns wide. Newest first. */
export const LatestPosts = ({ params }: { params?: InFocusListParams }) => {
	const { data, isLoading, isError } = useInFocusPosts(params);
	if (isLoading) return <p className="text-fb-muted">Loading posts…</p>;
	if (isError)
		return (
			<p className="text-fb-muted">Posts could not be loaded right now.</p>
		);
	const posts = data?.results ?? [];
	if (posts.length === 0) return null;

	return (
		<div className="-mx-3 grid grid-cols-1 items-start md:grid-cols-2 xl:grid-cols-3">
			{posts.map((post) => (
				<div key={post.id} className="px-3">
					<PostCard post={post} />
				</div>
			))}
		</div>
	);
};

export default LatestPosts;
