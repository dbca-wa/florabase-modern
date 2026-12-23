import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { FaBars, FaRightFromBracket, FaRightToBracket } from "react-icons/fa6";
import { useAuthStore, useUIStore } from "@/app/providers/store.provider";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { cn } from "@/shared/utils";

interface MenuLink {
	label: ReactNode;
	to: string;
}

interface MenuGroup {
	label: ReactNode;
	/** Path prefixes that mark this menu as the current section. */
	sections: string[];
	items: (MenuLink | "divider")[];
}

const MENUS: MenuGroup[] = [
	{
		label: "Find",
		sections: ["/browse", "/keys", "/search"],
		items: [
			{ label: "Browse the WA Flora", to: "/browse/family" },
			{ label: "Browse Interactive Keys", to: "/keys" },
			"divider",
			{ label: "Search the WA Flora", to: "/search/advanced" },
			{
				label: (
					<>
						Search <em>Nuytsia</em>
					</>
				),
				to: "/nuytsia/search",
			},
			{ label: "Search the Herbarium Specimens", to: "/search/specimen" },
		],
	},
	{
		label: <em>Nuytsia</em>,
		sections: ["/nuytsia"],
		items: [
			{ label: "Home", to: "/nuytsia" },
			{ label: "Current Issue", to: "/nuytsia/current" },
			{ label: "All Issues", to: "/nuytsia/issues" },
			{
				label: (
					<>
						Search <em>Nuytsia</em>
					</>
				),
				to: "/nuytsia/search",
			},
			{ label: "For Authors", to: "/nuytsia/authors" },
			{ label: "Other Resources", to: "/nuytsia/resources" },
			{
				label: (
					<>
						Contact <em>Nuytsia</em>
					</>
				),
				to: "/nuytsia/contact",
			},
		],
	},
	{
		label: "Our Flora",
		sections: ["/in-focus", "/statistics", "/projects"],
		items: [
			{ label: "In Focus", to: "/in-focus" },
			{ label: "Flora Statistics", to: "/statistics" },
			{ label: "Projects", to: "/projects" },
		],
	},
];

const LINK_CLASS =
	"block py-2 md:px-2 text-white/55 no-underline transition-colors hover:text-white/75 hover:no-underline focus-visible:outline-2 focus-visible:outline-white/60";

const ACTIVE_CLASS = "text-white hover:text-white";

/** The small downward caret Bootstrap draws after a dropdown toggle. */
const Caret = () => (
	<span
		aria-hidden
		className="ml-[0.255em] inline-block border-x-[0.3em] border-t-[0.3em] border-b-0 border-x-transparent border-t-current align-[0.255em]"
	/>
);

const MENU_CONTENT_CLASS =
	"z-[1040] animate-none! min-w-40 rounded-fb border border-black/[0.175] bg-white p-0 py-2 text-base text-fb-body shadow-none";

const MENU_ITEM_CLASS =
	"block w-full cursor-pointer rounded-none px-4 py-1 text-base text-fb-body no-underline whitespace-nowrap hover:bg-fb-light hover:text-fb-body focus:bg-fb-light data-[highlighted]:bg-fb-light";

const isInSection = (pathname: string, prefixes: string[]) =>
	prefixes.some(
		(prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
	);

const Dropdown = ({
	menu,
	active,
	onNavigate,
	alignEnd = false,
}: {
	menu: Pick<MenuGroup, "label" | "items">;
	active: boolean;
	onNavigate: () => void;
	alignEnd?: boolean;
}) => (
	<li className="pb-0">
		<DropdownMenu modal={false}>
			<DropdownMenuTrigger
				className={cn(
					LINK_CLASS,
					"cursor-pointer border-0 bg-transparent text-left data-[state=open]:text-white",
					active && ACTIVE_CLASS
				)}
			>
				{menu.label}
				<Caret />
			</DropdownMenuTrigger>
			<DropdownMenuContent
				align={alignEnd ? "end" : "start"}
				sideOffset={2}
				className={MENU_CONTENT_CLASS}
			>
				{menu.items.map((item, index) =>
					item === "divider" ? (
						<DropdownMenuSeparator
							key={`divider-${index}`}
							className="my-2 h-0 border-t border-black/[0.175] bg-transparent"
						/>
					) : (
						<DropdownMenuItem key={item.to} asChild className={MENU_ITEM_CLASS}>
							<Link to={item.to} onClick={onNavigate}>
								{item.label}
							</Link>
						</DropdownMenuItem>
					)
				)}
			</DropdownMenuContent>
		</DropdownMenu>
	</li>
);

/** The fixed green menu bar at the top of every page. */
const Nav = observer(() => {
	const { pathname } = useLocation();
	const uiStore = useUIStore();
	const authStore = useAuthStore();
	const open = uiStore.isHamburgerMenuOpen;
	const close = () => uiStore.setHamburgerMenuOpen(false);
	const isHome = pathname === "/";
	const user = authStore.user;

	return (
		<nav
			aria-label="Florabase menu"
			className="fixed inset-x-0 top-0 z-[1030] flex flex-wrap items-center bg-fb-brand py-2 text-fb-light print:hidden"
		>
			<div className="container-fb flex flex-wrap items-center justify-between md:flex-nowrap">
				{isHome ? (
					<span
						className="mr-4 py-[5px] text-xl leading-[30px] whitespace-nowrap text-white"
						title="Welcome to Florabase—the Western Australian flora"
					>
						<strong>Florabase</strong>
					</span>
				) : (
					<Link
						to="/"
						className="mr-4 py-[5px] text-xl leading-[30px] whitespace-nowrap text-white no-underline hover:text-white"
						aria-label="Return to the Florabase home page"
						title="Return to the Florabase home page"
					>
						Florabase
					</Link>
				)}
				<button
					type="button"
					className="rounded-fb border border-white/10 bg-transparent px-3 py-1 text-xl leading-none text-white/55 md:hidden"
					aria-expanded={open}
					aria-controls="menubar"
					onClick={() => uiStore.setHamburgerMenuOpen(!open)}
				>
					<span className="sr-only">Toggle navigation</span>
					<FaBars aria-hidden className="inline-block" />
				</button>
				<div
					id="menubar"
					className={cn(
						"w-full grow basis-full items-center md:flex md:w-auto md:basis-auto",
						open ? "block" : "hidden"
					)}
				>
					<ul className="mb-0 flex list-none flex-col pl-0 md:mr-auto md:flex-row">
						{MENUS.map((menu, index) => (
							<Dropdown
								key={index}
								menu={menu}
								active={isInSection(pathname, menu.sections)}
								onNavigate={close}
							/>
						))}
						<li className="pb-0">
							<Link
								to="/help"
								onClick={close}
								className={cn(
									LINK_CLASS,
									isInSection(pathname, ["/help"]) && ACTIVE_CLASS
								)}
							>
								Help
							</Link>
						</li>
					</ul>
					<ul className="mb-0 flex list-none flex-col pl-0 md:flex-row">
						{user ? (
							<Dropdown
								alignEnd
								active={isInSection(pathname, ["/account", "/admin"])}
								onNavigate={close}
								menu={{
									label: (
										<>
											Welcome <strong>{user.username}</strong>
										</>
									),
									items: [
										{
											label: (
												<>
													<FaRightFromBracket
														aria-hidden
														className="mr-1 inline-block"
													/>{" "}
													Sign out
												</>
											),
											to: "/signout",
										},
										{ label: "Account", to: "/account" },
										...(authStore.isManager
											? ([
													"divider",
													{ label: "Manage Users", to: "/admin/users" },
												] as const)
											: []),
										...(authStore.isAdmin
											? [{ label: "Developer Documentation", to: "/docs" }]
											: []),
									],
								}}
							/>
						) : (
							<>
								<li className="pb-0">
									<Link
										to="/auth/sign-up"
										onClick={close}
										className={cn(
											LINK_CLASS,
											isInSection(pathname, ["/auth/sign-up"]) && ACTIVE_CLASS
										)}
									>
										Sign Up
									</Link>
								</li>
								<li className="pb-0">
									<Link
										to="/auth/login"
										onClick={close}
										className={cn(
											LINK_CLASS,
											isInSection(pathname, ["/auth/login"]) && ACTIVE_CLASS
										)}
									>
										<FaRightToBracket
											aria-hidden
											className="mr-1 inline-block align-[-0.125em]"
										/>{" "}
										Sign in
									</Link>
								</li>
							</>
						)}
					</ul>
				</div>
			</div>
		</nav>
	);
});

export default Nav;
