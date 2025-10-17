import { BlogPostKind, GhostPost } from "../types";

export const getPostKind = (post: GhostPost): BlogPostKind => {
	const tagSlugs = post.tags.map((tag) => tag.slug.toLowerCase());

	if (tagSlugs.includes("potm") || tagSlugs.includes("plant-of-the-month")) {
		return "potm";
	}
	if (tagSlugs.includes("nuytsia") || tagSlugs.includes("new-to-nuytsia")) {
		return "nuytsia";
	}
	return "general";
};

// Helper function to get display title and subtitle
export const getBlogPostDisplay = (post: GhostPost) => {
	const kind = getPostKind(post);
	const publishedDate = new Date(post.published_at);

	switch (kind) {
		case "potm":
			return {
				title: "Plant of the Month",
				subtitle: publishedDate.toLocaleDateString("en-US", {
					month: "long",
					year: "numeric",
				}),
			};
		case "nuytsia":
			return {
				title: "New to Nuytsia",
				subtitle: null,
			};
		case "general":
		default:
			return {
				title: post.title,
				subtitle: null,
			};
	}
};

// Helper function to format date for display
export const formatDisplayDate = (isoDate: string): string => {
	const date = new Date(isoDate);
	return date.toLocaleDateString("en-US", {
		day: "numeric",
		month: "short",
		year: "numeric",
	});
};
