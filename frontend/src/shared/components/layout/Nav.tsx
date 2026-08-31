import { useUIStore } from "@/app/providers/store.provider";
import { observer } from "mobx-react-lite";
import { FaSignInAlt } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import { RxHamburgerMenu } from "react-icons/rx";
import { useNavigate } from "react-router";
import { Button } from "../ui";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "../ui/dropdown-menu";

import { cn } from "@/shared/utils";
import { FaCaretDown } from "react-icons/fa6";
import ThemeToggle from "./ThemeToggle";

const LeftMenuItems = () => {
	const navigate = useNavigate();
	const uiStore = useUIStore();

	// Close mobile menu when navigating
	const handleNavigate = (path: string) => {
		navigate(path);
		if (uiStore.isMobile) {
			uiStore.setHamburgerMenuOpen(false);
		}
	};

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant={"ghostHeaderLink"}
						className={cn(
							"min-h-[44px] touch-manipulation",
							"items-center justify-center",
							uiStore.isMobile && "w-full justify-center",
						)}
					>
						<span>Find</span>
						<span className="">
							<FaCaretDown />
						</span>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					className={cn(uiStore.isMobile && "w-screen max-w-none")}
				>
					<DropdownMenuGroup>
						<DropdownMenuItem
							onClick={() => handleNavigate("browse/family")}
							className="min-h-[44px] touch-manipulation"
						>
							Browse the WA Flora
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("keys")}
							className="min-h-[44px] touch-manipulation"
						>
							Browse Interactive Keys
						</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem
							onClick={() => handleNavigate("search/advanced")}
							className="min-h-[44px] touch-manipulation"
						>
							Search the WA Flora
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("nuytsia/search")}
							className="min-h-[44px] touch-manipulation"
						>
							Search Nuytsia
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("search/specimen")}
							className="min-h-[44px] touch-manipulation"
						>
							Search the Herbarium Specimens
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant={"ghostHeaderLink"}
						className={cn(
							"min-h-[44px] touch-manipulation",
							uiStore.isMobile && "w-full justify-center",
						)}
					>
						<span className="italic">Nuytsia</span>
						<span className="">
							<FaCaretDown />
						</span>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					className={cn(uiStore.isMobile && "w-screen max-w-none")}
				>
					<DropdownMenuGroup>
						<DropdownMenuItem
							onClick={() => handleNavigate("nuytsia")}
							className="min-h-[44px] touch-manipulation"
						>
							Home
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("nuytsia/current")}
							className="min-h-[44px] touch-manipulation"
						>
							Current Issue
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("nuytsia/issues")}
							className="min-h-[44px] touch-manipulation"
						>
							All Issues
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("nuytsia/search")}
							className="min-h-[44px] touch-manipulation"
						>
							Search Nuytsia
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("nuytsia/authors")}
							className="min-h-[44px] touch-manipulation"
						>
							For Authors
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("nuytsia/resources")}
							className="min-h-[44px] touch-manipulation"
						>
							Other Resources
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("nuytsia/contact")}
							className="min-h-[44px] touch-manipulation"
						>
							Contact Nuytsia
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>

			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant={"ghostHeaderLink"}
						className={cn(
							"min-h-[44px] touch-manipulation",
							uiStore.isMobile && "w-full justify-center",
						)}
					>
						<span>Our Flora</span>
						<span className="">
							<FaCaretDown />
						</span>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					className={cn(uiStore.isMobile && "w-screen max-w-none")}
				>
					<DropdownMenuGroup>
						<DropdownMenuItem
							onClick={() => handleNavigate("in-focus")}
							className="min-h-[44px] touch-manipulation"
						>
							In Focus
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("statistics")}
							className="min-h-[44px] touch-manipulation"
						>
							Flora Statistics
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => handleNavigate("projects")}
							className="min-h-[44px] touch-manipulation"
						>
							Projects
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>

			<Button
				variant={"ghostHeaderLink"}
				onClick={() => handleNavigate("/help")}
				className={cn(
					"min-h-[44px] touch-manipulation",
					uiStore.isMobile && "w-full justify-center",
				)}
			>
				<span>Help</span>
			</Button>
		</>
	);
};

const RightMenuItems = () => {
	const navigate = useNavigate();
	const uiStore = useUIStore();

	// Close mobile menu when navigating
	const handleNavigate = (path: string) => {
		navigate(path);
		if (uiStore.isMobile) {
			uiStore.setHamburgerMenuOpen(false);
		}
	};

	return (
		<>
			<ThemeToggle />
			<Button
				variant={"ghostHeaderLink"}
				onClick={() => handleNavigate("/auth/sign-up")}
				className={cn(
					"min-h-[44px] touch-manipulation",
					uiStore.isMobile && "w-full justify-center",
				)}
			>
				<span>Sign Up</span>
			</Button>
			<Button
				variant={"ghostHeaderLink"}
				onClick={() => handleNavigate("/auth/login")}
				className={cn(
					"min-h-[44px] touch-manipulation",
					uiStore.isMobile && "w-full justify-center",
				)}
			>
				<FaSignInAlt />
				<span>Sign In</span>
			</Button>
		</>
	);
};

const Nav = observer(() => {
	const uiStore = useUIStore();
	const navigate = useNavigate();

	return (
		<div
			className={cn(
				uiStore.isMobile ? "min-h-14" : "h-14",
				"flex flex-col fb-brand bg-brand text-white",
				"mobile-padding md:tablet-padding lg:desktop-padding",
			)}
		>
			<nav
				className={cn(
					"w-full flex justify-between items-center",
					"h-14",
				)}
			>
				{/* Left */}
				<div className="flex items-center">
					<span
						className="font-semibold text-[20px] cursor-pointer touch-manipulation"
						onClick={() => navigate("/")}
						role="button"
						tabIndex={0}
						onKeyDown={(e) => {
							if (e.key === "Enter" || e.key === " ") {
								navigate("/");
							}
						}}
						aria-label="Go to Florabase homepage"
					>
						Florabase
					</span>
					{!uiStore.isMobile && (
						<div className="ml-2">
							<LeftMenuItems />
						</div>
					)}
				</div>

				{/* Right */}
				<div className="flex items-center gap-2">
					{uiStore.isMobile ? (
						<Button
							variant={"ghostHeaderLink"}
							onClick={() => uiStore.toggleHamburgerMenu()}
							className="min-h-[44px] min-w-[44px] touch-manipulation p-2"
							aria-label={
								uiStore.isHamburgerMenuOpen
									? "Close navigation menu"
									: "Open navigation menu"
							}
							aria-expanded={uiStore.isHamburgerMenuOpen}
							aria-controls="mobile-navigation-menu"
						>
							{!uiStore.isHamburgerMenuOpen ? (
								<RxHamburgerMenu className="size-6" />
							) : (
								<ImCross className="size-6" />
							)}
						</Button>
					) : (
						<>
							{/* <ThemeToggle /> */}
							<RightMenuItems />
						</>
					)}
				</div>
			</nav>

			{/* Mobile menu with smooth animation */}
			<div
				id="mobile-navigation-menu"
				className={cn(
					"overflow-hidden transition-all duration-300 ease-in-out",
					uiStore.isHamburgerMenuOpen
						? "max-h-96 opacity-100"
						: "max-h-0 opacity-0",
				)}
				aria-hidden={!uiStore.isHamburgerMenuOpen}
			>
				<div className="flex flex-col items-center w-full py-4 gap-2">
					<div className="flex flex-col items-center gap-2 w-full">
						<LeftMenuItems />
					</div>
					<div className="flex flex-col items-center gap-2 w-full mt-4 pt-4 border-t border-white/20">
						<RightMenuItems />
					</div>
				</div>
			</div>
		</div>
	);
});

export default Nav;
