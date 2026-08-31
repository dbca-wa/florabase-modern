import { useNavigate } from "react-router";
import type { InFocusPost } from "@/shared/types";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardTitle,
	CardFooter,
} from "@/shared/components/ui/card";

// Placeholder shown when a post has no feature image, keeping card heights even.
const PLACEHOLDER_IMAGE =
	"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlPC90ZXh0Pjwvc3ZnPg==";

const formatDisplayDate = (isoDate: string): string => {
	const date = new Date(isoDate);
	if (Number.isNaN(date.getTime())) return isoDate;
	return date.toLocaleDateString("en-AU", {
		day: "numeric",
		month: "short",
		year: "numeric",
	});
};

/** Summary card for a single In Focus feature post. */
export const PostCard = ({ post }: { post: InFocusPost }) => {
	const navigate = useNavigate();

	return (
		<Card className="h-full p-0 border-0 gap-0 relative flex flex-col">
			<img
				src={post.feature_image ?? PLACEHOLDER_IMAGE}
				alt={post.feature_image ? post.title : ""}
				className="w-full h-100 object-cover rounded-t-lg"
			/>
			<CardContent className="p-6 border-b border-gray-200 flex-1">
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
					variant="link"
					className="touch-manipulation p-0 underline"
				>
					Read
				</Button>
			</CardContent>
			<CardFooter className="text-sm text-gray-500 bg-[#F9F9F9]">
				{formatDisplayDate(post.published_date)}
			</CardFooter>
		</Card>
	);
};

export default PostCard;
