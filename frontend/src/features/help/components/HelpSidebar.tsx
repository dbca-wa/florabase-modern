import { Link } from "react-router";
import { FbCard, FbCardHeader } from "@/shared/components/layout/FbCard";
import { cn } from "@/shared/utils";

export type HelpPage =
	| "introduction"
	| "glossary"
	| "conservation-codes"
	| "contact-us"
	| "privacy"
	| "copyright"
	| "keys"
	| "maps"
	| "photos"
	| "names"
	| "docs"
	| "resources"
	| "icons"
	| "search";

interface HelpLink {
	page: HelpPage;
	to: string;
	label: string;
	note?: string;
}

const LINKS: HelpLink[] = [
	{ page: "introduction", to: "/help/", label: "Introduction to Florabase" },
	{ page: "glossary", to: "/help/glossary", label: "Botanical Glossary" },
	{
		page: "conservation-codes",
		to: "/help/conservation-codes",
		label: "Conservation Codes",
	},
	{ page: "contact-us", to: "/help/contact", label: "Contact" },
	{ page: "privacy", to: "/help/privacy", label: "Privacy" },
	{
		page: "copyright",
		to: "/help/copyright",
		label: "Copyright and Conditions of Use",
	},
	{ page: "keys", to: "/help/keys", label: "Interactive Keys" },
	{ page: "maps", to: "/help/maps", label: "Maps" },
	{ page: "photos", to: "/help/photos", label: "Photographs" },
	{ page: "names", to: "/help/names", label: "Plant Names" },
	{
		page: "docs",
		to: "/help/docs/",
		label: "Publication Guidelines and Tutorials",
	},
	{
		page: "resources",
		to: "/help/resources/",
		label: "Resources",
		note: "Downloads and Links",
	},
	{ page: "icons", to: "/help/searchicons", label: "About the Search Icons" },
	{ page: "search", to: "/help/searches", label: "Searching Florabase" },
];

const ITEM =
	"relative block w-full border-t border-black/[0.176] px-4 py-2 text-left text-fb-muted no-underline first:border-t-0 hover:bg-fb-light hover:text-black hover:no-underline";
const ACTIVE =
	"z-[2] border-fb-primary bg-fb-primary text-white hover:bg-fb-primary hover:text-white";

/** The list of help pages beside each help page, with the current one highlighted. */
export const HelpSidebar = ({ active }: { active?: HelpPage }) => (
	<div className="w-full px-3 lg:w-3/12">
		<FbCard className="mb-12 text-fb-body">
			<FbCardHeader>Help</FbCardHeader>
			<nav aria-label="Help pages" className="flex flex-col">
				{LINKS.map((link) => (
					<Link
						key={link.page}
						to={link.to}
						className={cn(ITEM, link.page === active && ACTIVE)}
						aria-current={link.page === active ? "page" : undefined}
					>
						{link.note ? (
							<div>
								<p className="mb-1">{link.label}</p>
								<small>{link.note}</small>
							</div>
						) : (
							link.label
						)}
					</Link>
				))}
			</nav>
		</FbCard>
	</div>
);
