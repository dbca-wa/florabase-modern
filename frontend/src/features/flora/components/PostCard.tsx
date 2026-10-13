import { Link } from "react-router";
import type { InFocusPost } from "@/shared/types";
import { SafeHtml } from "@/shared/components/SafeHtml";
import { formatShortDate } from "@/shared/utils/date-format.utils";

/** Summary card for one In Focus post. */
export const PostCard = ({ post }: { post: InFocusPost }) => (
	<div className="mb-4 flex min-w-0 flex-col rounded-fb-lg border border-black/[0.176] bg-white break-words text-fb-body">
		{post.feature_image ? (
			<img
				src={post.feature_image}
				className="w-full rounded-t-[calc(0.2rem-1px)]"
				alt="Post feature image"
			/>
		) : (
			<div
				aria-hidden
				className="h-64 w-full rounded-t-[calc(0.2rem-1px)] bg-fb-secondary-lighter"
			/>
		)}
		<div className="flex-auto p-4">
			<SafeHtml
				as="h2"
				inline
				html={post.title}
				className="mt-0 mb-2 text-[calc(1.25833rem+0.09996vw)] text-fb-body xl:text-[1.3333rem]"
			/>
			{post.subtitle && (
				<SafeHtml
					as="p"
					inline
					html={post.subtitle}
					className="-mt-1 mb-2 font-heading text-xl/[1.2] font-medium text-fb-secondary"
				/>
			)}
			{post.excerpt && <SafeHtml as="p" inline html={post.excerpt} />}
			<Link to={`/in-focus/${post.id}`}>Read</Link>
			{post.updated_at && (
				<small className="text-[87.5%] font-light">
					<br />
					Updated: <span>{formatShortDate(post.updated_at)}</span>
				</small>
			)}
		</div>
		<div className="flex justify-between rounded-b-[calc(0.2rem-1px)] border-t border-black/[0.176] bg-[rgba(33,37,41,0.03)] px-4 py-2 text-[87.5%] text-[#6c757d]">
			<span>{formatShortDate(post.published_at)}</span>
		</div>
	</div>
);

export default PostCard;
