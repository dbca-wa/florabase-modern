import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { FaUsers } from "react-icons/fa6";
import { FbCard, FbCardHeader } from "@/shared/components/layout/FbCard";
import { cn } from "@/shared/utils";

export type AdminPage = "users" | "renewals" | "pendings";

const LINKS: { page: AdminPage; to: string; label: string }[] = [
	{ page: "users", to: "/admin/users", label: "All Users" },
	{ page: "renewals", to: "/admin/renewals", label: "Renewals" },
	{
		page: "pendings",
		to: "/admin/pending-registrations",
		label: "Pending Registrations",
	},
];

const ITEM =
	"relative block w-full border-t border-black/[0.176] px-4 py-2 text-left text-fb-muted no-underline first:border-t-0";
const LINK = "hover:bg-fb-light hover:text-black hover:no-underline";
const ACTIVE =
	"z-[2] border-fb-primary bg-fb-primary text-white hover:bg-fb-primary hover:text-white";
const ICON = "mr-1 inline-block h-[1em] w-[1.25em] align-[-0.125em]";

/** The administration task list beside each administration page. */
export const AdminSidebar = ({
	active,
	q = "",
}: {
	active?: AdminPage;
	/** The current user search, shown in the search field. */
	q?: string;
}) => {
	const navigate = useNavigate();
	const [search, setSearch] = useState(q);

	const onSubmit = (event: FormEvent) => {
		event.preventDefault();
		navigate(`/admin/search-users?q=${encodeURIComponent(search)}`);
	};

	return (
		<div className="w-full px-3 lg:w-3/12 lg:flex-none">
			<FbCard className="mt-12 lg:mt-0">
				<FbCardHeader>Administration Tasks</FbCardHeader>
				<nav aria-label="Administration tasks" className="flex flex-col">
					{LINKS.map((link) => (
						<Link
							key={link.page}
							to={link.to}
							className={cn(ITEM, LINK, link.page === active && ACTIVE)}
							aria-current={link.page === active ? "page" : undefined}
						>
							<FaUsers className={ICON} aria-hidden /> {link.label}
						</Link>
					))}
					<div className={ITEM}>
						<form
							role="search"
							action="/admin/search-users"
							onSubmit={onSubmit}
						>
							<div className="relative">
								<input
									className="fb-input peer h-[calc(3.5rem+2px)] pt-[1.625rem] pb-[0.625rem] placeholder:text-transparent"
									type="text"
									id="q"
									name="q"
									value={search}
									onChange={(event) => setSearch(event.target.value)}
									placeholder="Search users"
								/>
								<label
									htmlFor="q"
									className="pointer-events-none absolute top-0 left-0 h-full max-w-full origin-top-left truncate border border-transparent px-3 py-4 text-[rgba(33,37,41,0.65)] transition-[opacity,transform] duration-100 peer-focus:opacity-65 peer-focus:[transform:scale(0.85)_translateY(-0.5rem)_translateX(0.15rem)] peer-[:not(:placeholder-shown)]:opacity-65 peer-[:not(:placeholder-shown)]:[transform:scale(0.85)_translateY(-0.5rem)_translateX(0.15rem)]"
								>
									Search for a user
								</label>
							</div>
						</form>
					</div>
				</nav>
			</FbCard>
		</div>
	);
};
