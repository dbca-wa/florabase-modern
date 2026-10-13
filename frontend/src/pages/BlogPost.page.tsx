import { Link, useParams } from "react-router";
import { InFocusTags, useInFocusPost } from "@/features/flora";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { SafeHtml } from "@/shared/components/SafeHtml";

/** One In Focus post: its tags and body, beside the tag list. */
const BlogPostPage = () => {
	const { id } = useParams();
	const { data: post, isLoading, isError } = useInFocusPost(id);

	const title = post ? (
		<PageTitle
			subtitle={
				post.subtitle ? <SafeHtml inline html={post.subtitle} /> : undefined
			}
		>
			<SafeHtml inline html={post.title} />
		</PageTitle>
	) : (
		<PageTitle>In Focus</PageTitle>
	);

	return (
		<PageLayout
			preamble={<Preamble>{title}</Preamble>}
			mainClassName="lg:w-9/12 lg:flex-none"
			sidebar={
				<div className="w-full px-3 lg:w-3/12">
					<InFocusTags />
				</div>
			}
		>
			{isLoading && <p className="text-fb-muted">Loading post…</p>}
			{(isError || (!isLoading && !post)) && (
				<p>
					The requested post could not be found. See{" "}
					<Link to="/in-focus">all posts</Link>.
				</p>
			)}
			{post && (
				<>
					{post.tags.length > 0 && (
						<p>
							{post.tags.map((tag) => (
								<Link
									key={tag.slug}
									to={`/in-focus/tag/${tag.slug}`}
									className="text-inherit no-underline hover:text-inherit"
								>
									<small>
										<strong>{tag.name}</strong>
									</small>{" "}
								</Link>
							))}
						</p>
					)}
					{post.html && (
						<SafeHtml as="div" html={post.html} className="fb-content" />
					)}
				</>
			)}
		</PageLayout>
	);
};

export default BlogPostPage;
