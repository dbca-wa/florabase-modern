import { useNavigate } from "react-router-dom";
import { formatDisplayDate, getBlogPostDisplay, getPostKind } from "../utils";
import { GhostPost } from "../types";
import { Button } from "@/shared/components/ui";

const BlogPost = ({ post }: { post: GhostPost }) => {
	const navigate = useNavigate();
	const display = getBlogPostDisplay(post);
	const kind = getPostKind(post);

	return (
		<div className="border rounded-xl overflow-hidden border-gray-300 w-full h-full flex gap-4 flex-col">
			{/* Image */}
			{post.feature_image && (
				<img
					src={post.feature_image}
					alt={post.feature_image_alt || display.title}
					className="w-full h-48 object-cover"
				/>
			)}

			{/* Content */}
			<div className="p-4 flex flex-col gap-4 flex-1">
				{/* Title & Subtitle */}
				<div>
					<h2 className="text-xl font-semibold">{display.title}</h2>
					{display.subtitle && (
						<h3 className="text-lg font-semibold text-muted-foreground">
							{display.subtitle}
						</h3>
					)}
				</div>

				{/* Body - use excerpt or truncated HTML */}
				<div className="flex-1">
					{post.custom_excerpt ? (
						<p className="text-muted-foreground">
							{post.custom_excerpt}
						</p>
					) : (
						<p className="text-muted-foreground">{post.excerpt}</p>
					)}
				</div>

				{/* Read Link */}
				<div>
					<Button
						variant="blogLink"
						onClick={() => navigate(`/in-focus/${post.slug}`)}
					>
						Read
					</Button>
				</div>

				{/* Date */}
				<div>
					<p className="text-sm text-muted-foreground">
						{formatDisplayDate(post.published_at)}
					</p>
				</div>
			</div>
		</div>
	);
};

export default BlogPost;
