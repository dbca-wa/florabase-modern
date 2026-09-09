import { Card } from "@/shared/components/ui/card";
import type { ReactNode } from "react";

// Identifiers for the currently active sidebar link, used to highlight it.
export type NuytsiaSidebarPage =
	| "nuytsia-index"
	| "nuytsia-current"
	| "nuytsia-issues"
	| "nuytsia-search"
	| "nuytsia-authors"
	| "nuytsia-resources"
	| "nuytsia-contact";

interface NuytsiaSidebarProps {
	journalCoverImage: string;
	currentPage?: NuytsiaSidebarPage;
}

const FALLBACK_COVER =
	"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjcwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5OdXl0c2lhIENvdmVyPC90ZXh0Pjwvc3ZnPg==";

const NAV_ITEMS: { href: string; page: NuytsiaSidebarPage; label: ReactNode }[] =
	[
		{
			href: "/nuytsia",
			page: "nuytsia-index",
			label: (
				<>
					<em>Nuytsia</em> Home
				</>
			),
		},
		{
			href: "/nuytsia/current",
			page: "nuytsia-current",
			label: <>Current Issue</>,
		},
		{
			href: "/nuytsia/issues",
			page: "nuytsia-issues",
			label: <>All Issues</>,
		},
		{
			href: "/nuytsia/search",
			page: "nuytsia-search",
			label: (
				<>
					<strong>Search</strong> <em>Nuytsia</em>
				</>
			),
		},
		{
			href: "/nuytsia/authors",
			page: "nuytsia-authors",
			label: <>For Authors</>,
		},
		{
			href: "/nuytsia/resources",
			page: "nuytsia-resources",
			label: <>Other Resources</>,
		},
		{
			href: "/nuytsia/contact",
			page: "nuytsia-contact",
			label: (
				<>
					Contact <em>Nuytsia</em>
				</>
			),
		},
	];

/** Navigation and cover-image sidebar shared by every Nuytsia page. */
export const NuytsiaSidebar = ({
	journalCoverImage,
	currentPage,
}: NuytsiaSidebarProps) => {
	return (
		<Card className="bg-light mt-5 mt-lg-0">
			<img
				src={journalCoverImage}
				className="img-fluid card-img-top"
				title="Current issue of Nuytsia"
				alt="Nuytsia journal cover"
				onError={(e) => {
					e.currentTarget.src = FALLBACK_COVER;
				}}
			/>

			<div className="list-group list-group-flush border-top-0">
				{NAV_ITEMS.map((item) => (
					<a
						key={item.href}
						href={item.href}
						className={`list-group-item list-group-item-action ${
							currentPage === item.page ? "active" : ""
						}`}
					>
						{item.label}
					</a>
				))}
			</div>

			<div className="d-flex mx-3 my-2">
				<div className="flex-shrink-0">
					<a
						className="text-reset"
						href="/nuytsia/news"
						title="Publication Alert news feed"
					>
						<i className="fa-solid fa-square-rss fa-2x"></i>
					</a>
				</div>
				<div className="flex-grow-1 ms-3">
					Subscribe to our{" "}
					<a href="/nuytsia/news" className="text-blue-600 underline">
						<strong>Publication Alert</strong> news feed
					</a>
					.
					<span className="small">
						(
						<a
							href="https://en.wikipedia.org/wiki/Web_feed"
							className="text-blue-600 underline"
						>
							What is this?
						</a>
						)
					</span>
				</div>
			</div>
		</Card>
	);
};
