import DOMPurify from "dompurify";
import { createElement, useMemo, type HTMLAttributes } from "react";

/** Tags allowed in short fields such as titles and excerpts. */
const INLINE_TAGS = [
	"a",
	"b",
	"br",
	"em",
	"i",
	"span",
	"strong",
	"sub",
	"sup",
	"u",
];

interface SafeHtmlProps extends Omit<
	HTMLAttributes<HTMLElement>,
	"dangerouslySetInnerHTML"
> {
	html: string;
	/** Element to render. Defaults to a span. */
	as?: keyof HTMLElementTagNameMap;
	/** Allow only inline formatting, for titles and similar short text. */
	inline?: boolean;
}

/**
 * Renders HTML supplied by the API, such as blog content, after removing
 * scripts, event handlers and any other unsafe markup.
 */
export const SafeHtml = ({
	html,
	as = "span",
	inline = false,
	...props
}: SafeHtmlProps) => {
	const clean = useMemo(
		() =>
			DOMPurify.sanitize(
				html,
				inline
					? { ALLOWED_TAGS: INLINE_TAGS, ALLOWED_ATTR: ["href", "title"] }
					: {}
			),
		[html, inline]
	);
	return createElement(as, {
		...props,
		dangerouslySetInnerHTML: { __html: clean },
	});
};
