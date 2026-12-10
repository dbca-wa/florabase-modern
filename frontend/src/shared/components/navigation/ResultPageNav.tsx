import { Link } from "react-router";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { cn } from "@/shared/utils";

interface PageNavItem {
	text: string;
	link: string;
	active: boolean;
}

/** The links of a set of result pages: previous, numbered or lettered, and next. */
export interface PageNav {
	previous: string | null;
	next: string | null;
	items: PageNavItem[];
}

const LINK =
	"relative -ml-px block border border-fb-border bg-white px-3 py-1.5 leading-6 text-fb-primary no-underline transition-colors duration-150 hover:z-[2] hover:bg-fb-light hover:text-fb-primary-hover focus-visible:z-[3] focus-visible:shadow-[0_0_0_0.25rem_rgba(63,132,229,0.25)] focus-visible:outline-none";
const ACTIVE =
	"z-[3] border-fb-primary bg-fb-primary text-white hover:bg-fb-primary hover:text-white";
const ICON = "inline-block h-[1em] w-auto align-[-0.125em]";

/** The previous, numbered or lettered, and next links around result pages. */
export const ResultPageNav = ({
	nav,
	label = "Result navigation",
}: {
	nav: PageNav;
	/** Accessible name; give each navigation on a page its own. */
	label?: string;
}) => {
	const items = [
		...(nav.previous
			? [{ key: "previous", link: nav.previous, previous: true }]
			: []),
		...nav.items.map((item) => ({ key: item.link, ...item })),
		...(nav.next ? [{ key: "next", link: nav.next, next: true }] : []),
	];
	return (
		<nav aria-label={label}>
			<ul className="mb-4 flex list-none flex-wrap pl-0">
				{items.map((item, index) => {
					const edge = cn(
						index === 0 && "ml-0 rounded-l-fb",
						index === items.length - 1 && "rounded-r-fb"
					);
					if ("previous" in item) {
						return (
							<li key={item.key} className="mb-1">
								<Link
									to={item.link}
									className={cn(LINK, edge)}
									title="Previous page"
									aria-label="Previous page"
								>
									<FaChevronLeft className={ICON} aria-hidden />
								</Link>
							</li>
						);
					}
					if ("next" in item) {
						return (
							<li key={item.key} className="mb-1">
								<Link
									to={item.link}
									className={cn(LINK, edge)}
									title="Next page"
									aria-label="Next page"
								>
									<FaChevronRight className={ICON} aria-hidden />
								</Link>
							</li>
						);
					}
					return (
						<li key={item.key} className="mb-1">
							<Link
								to={item.link}
								className={cn(LINK, edge, item.active && ACTIVE)}
								aria-current={item.active ? "page" : undefined}
							>
								{item.text}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
};
