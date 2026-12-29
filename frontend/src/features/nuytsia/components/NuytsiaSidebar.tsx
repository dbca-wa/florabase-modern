import type { ReactNode } from "react";
import { Link } from "react-router";
import { FaSquareRss } from "react-icons/fa6";
import { cn, mediaUrl } from "@/shared/utils";
import { useNuytsiaHome } from "../hooks/useNuytsia";
/** Identifies the sidebar link to highlight for the page being shown. */
export type NuytsiaSidebarPage =
	| "index"
	| "current"
	| "issues"
	| "search"
	| "authors"
	| "resources"
	| "contact";
const NAV_ITEMS: { to: string; page: NuytsiaSidebarPage; label: ReactNode }[] =
	[
		{
			to: "/nuytsia",
			page: "index",
			label: (
				<>
					<em>Nuytsia</em> Home
				</>
			),
		},
		{ to: "/nuytsia/current", page: "current", label: "Current Issue" },
		{ to: "/nuytsia/issues", page: "issues", label: "All Issues" },
		{
			to: "/nuytsia/search",
			page: "search",
			label: (
				<>
					<strong>Search</strong> <em>Nuytsia</em>
				</>
			),
		},
		{ to: "/nuytsia/authors", page: "authors", label: "For Authors" },
		{ to: "/nuytsia/resources", page: "resources", label: "Other Resources" },
		{
			to: "/nuytsia/contact",
			page: "contact",
			label: (
				<>
					Contact <em>Nuytsia</em>
				</>
			),
		},
	];
const ITEM =
	"block bg-white px-4 py-2 text-black/75 no-underline transition-colors duration-150 hover:bg-[#f8f9fa] hover:text-black/75 focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_0.25rem_rgba(63,132,229,0.5)]";
const ACTIVE = "bg-fb-primary text-white hover:bg-fb-primary hover:text-white";
/** The cover of the current volume and the journal's navigation links. */
export const NuytsiaSidebar = ({ page }: { page: NuytsiaSidebarPage }) => {
	const { data: home } = useNuytsiaHome();
	const volume = home?.volumes.find(
		(v) => v.id === home.current_issue?.volume_id
	);
	const caption = volume ? `Cover of Volume ${volume.number}` : undefined;
	return (
		<div className="mt-12 flex flex-col rounded-fb border border-black/[0.176] bg-[#f8f9fa] lg:mt-0">
			{volume?.cover_url && (
				<img
					src={mediaUrl(volume.cover_url)}
					width={600}
					height={848}
					className="h-auto w-full max-w-full rounded-t-[calc(0.2rem-1px)]"
					title={caption}
					alt={caption}
				/>
			)}
			<nav aria-label="Nuytsia">
				<ul className="m-0 list-none border-t-0 p-0">
					{NAV_ITEMS.map((item) => (
						<li key={item.to} className="border-b border-black/[0.176] pb-0">
							<Link
								to={item.to}
								className={cn(ITEM, page === item.page && ACTIVE)}
								aria-current={page === item.page ? "page" : undefined}
							>
								{item.label}
							</Link>
						</li>
					))}
				</ul>
			</nav>
			<div className="mx-4 my-2 flex text-[#212529]">
				<div className="shrink-0">
					<a
						href="/nuytsia/news"
						title="Publication Alert news feed"
						aria-label="Publication Alert news feed"
						className="text-inherit hover:text-inherit"
					>
						<FaSquareRss className="h-8 w-[26px]" aria-hidden />
					</a>
				</div>
				<div className="ml-4 min-w-0 flex-1">
					Subscribe to our{" "}
					<a href="/nuytsia/news">
						<strong>Publication Alert</strong> news feed
					</a>
					.{" "}
					<span className="text-sm">
						(<a href="https://en.wikipedia.org/wiki/Web_feed">What is this?</a>)
					</span>
				</div>
			</div>
		</div>
	);
};
