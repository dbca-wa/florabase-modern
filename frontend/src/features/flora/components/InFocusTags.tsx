import { Link } from "react-router";
import { cn } from "@/shared/utils";
import { useInFocusTags } from "../hooks/useInFocus";

const ITEM_CLASS =
	"relative block w-full border-b border-fb-border px-4 py-2 text-left text-fb-muted no-underline hover:bg-fb-light hover:text-black hover:no-underline last:border-b-0";

const ACTIVE_CLASS =
	"z-[2] border-fb-primary bg-fb-primary text-white hover:bg-fb-primary hover:text-white";

/** The In Focus tag list, with the current tag (or All Items) highlighted. */
export const InFocusTags = ({ activeTag }: { activeTag?: string }) => {
	const { data: tags } = useInFocusTags();
	if (!tags || tags.length === 0) return null;

	return (
		<div className="flex min-w-0 flex-col rounded-fb-lg border border-black/[0.176] bg-white text-fb-body">
			<div className="border-b border-black/[0.176] bg-[rgba(33,37,41,0.03)] px-4 py-2">
				Tags
			</div>
			<nav aria-label="In Focus tags" className="flex flex-col">
				<Link
					to="/in-focus"
					className={cn(ITEM_CLASS, !activeTag && ACTIVE_CLASS)}
					aria-current={!activeTag ? "true" : undefined}
				>
					All Items
				</Link>
				{tags.map((tag) => (
					<Link
						key={tag.slug}
						to={`/in-focus/tag/${tag.slug}`}
						className={cn(ITEM_CLASS, activeTag === tag.slug && ACTIVE_CLASS)}
						aria-current={activeTag === tag.slug ? "true" : undefined}
					>
						<span className="flex w-full justify-between">
							<span>{tag.description}</span>
							<span className="inline-block rounded-fb bg-fb-light px-[0.65em] py-[0.4em] text-[0.75em] leading-none text-black">
								{tag.count}
							</span>
						</span>
					</Link>
				))}
			</nav>
		</div>
	);
};
