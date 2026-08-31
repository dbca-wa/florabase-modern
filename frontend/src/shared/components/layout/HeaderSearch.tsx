import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { Button } from "../ui";
import { Input } from "../ui/input";
import { cn } from "@/shared/utils";
import { FaExclamation, FaSearch } from "react-icons/fa";
import { GrHelp } from "react-icons/gr";
import { HelpCircle, HelpCircleIcon } from "lucide-react";
import { MdHelpCenter } from "react-icons/md";

const ServiceNotice = () => {
	return (
		<div
			className={cn(
				"bg-[#F3E4D1]",
				"text-[#4D3008]",
				"mobile-padding md:tablet-padding lg:desktop-padding",
				"py-8",
			)}
		>
			<div className="flex gap-3 items-center">
				<div className="bg-[#B5A18B] rounded-xl p-1.5">
					<FaExclamation />
				</div>
				<h2 className="font-bold text-xl">Service Notice</h2>
			</div>
			<p className="mt-3 leading-7">
				The Western Australian Herbarium’s collections management
				system, WAHerb, and DBCA’s flora taxonomic names application,
				WACensus, have been set to read-only mode since 1 October 2025.
				Recent taxonomic changes are not currently being reflected in
				Florabase, herbarium collections, or the census. The Herbarium
				team, working with the Biodiversity Information Office, now have
				the Nomos-hosted WACensus in production, and we will begin to
				update the flora and fungi for WA within the system soon. The
				Specify project team continues to test and streamline the new
				collections management system, and we expect this to be online
				in October. Please reach out to us if you have any questions or
				concerns.
			</p>
			<p className="mt-4 text-sm font-light">
				The notice period started at 9:25 am on Friday, 12 December 2025
				+08:00 and will end at 12:00 pm on Thursday, 1 October 2026
				+08:00.
			</p>
		</div>
	);
};

const HeaderImages = () => {
	return (
		<div className="w-full hidden md:flex">
			<img className="header-image" src="/images/header/97050.jpg" />
			<img className="header-image" src="/images/header/67957.jpg" />
			<img className="header-image" src="/images/header/97182.jpg" />
			<img className="header-image" src="/images/header/62408.jpg" />
		</div>
	);
};

const HeaderSearch = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [isExpanded, setIsExpanded] = useState(false);
	const navigate = useNavigate();
	const location = useLocation();

	// Don't show HeaderSearch on auth routes
	const isAuthRoute = location.pathname.startsWith("/auth/");

	if (isAuthRoute) {
		return null;
	}

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault();
		if (searchQuery.trim()) {
			// Navigate to advanced search with query parameter
			navigate(
				`/search/advanced?q=${encodeURIComponent(searchQuery.trim())}`,
			);
			setSearchQuery("");
			setIsExpanded(false);
		}
	};

	const handleToggleSearch = () => {
		setIsExpanded(!isExpanded);
		if (!isExpanded) {
			// Focus the input when expanding on mobile
			setTimeout(() => {
				const input = document.getElementById("header-search-input");
				input?.focus();
			}, 100);
		}
	};

	return (
		<>
			{/* Service notice to be adjusted - add close button and remember choice until new notice to prevent clutter */}
			<ServiceNotice />

			{/* Header Images (dashboard only) */}
			<HeaderImages />

			{/* Main Header Search */}
			<div className="bg-white border-b-2 border-[#4f6f45] px-4 fb-brand-light py-9 ">
				<div className="container mx-auto w-full relative">
					<div className="flex w-full justify-end absolute -top-6 right-0">
						<a className="fb-link" href="/search/advanced">
							Advanced Search
						</a>
					</div>
					{/* Mobile: Collapsible search */}
					<div className="sm:hidden">
						{!isExpanded ? (
							<Button
								variant="outline"
								onClick={handleToggleSearch}
								className="w-full min-h-[44px] touch-manipulation justify-start text-gray-500"
								aria-label="Open search"
							>
								<FaSearch className="mr-2" />
								<span>Search FloraBase...</span>
							</Button>
						) : (
							<form
								onSubmit={handleSearch}
								className="flex gap-2"
							>
								<Input
									id="header-search-input"
									type="search"
									placeholder="Search FloraBase..."
									value={searchQuery}
									onChange={(e) =>
										setSearchQuery(e.target.value)
									}
									className="flex-1 min-h-[44px] touch-manipulation"
									autoComplete="off"
								/>
								<Button
									type="submit"
									className="min-h-[44px] min-w-[44px] touch-manipulation"
									aria-label="Search"
								>
									{/* <FaSearch /> */}
									Go
								</Button>
								<Button
									type="button"
									variant="outline"
									onClick={handleToggleSearch}
									className="min-h-[44px] min-w-[44px] touch-manipulation"
									aria-label="Close search"
								>
									×
								</Button>
							</form>
						)}
					</div>

					{/* Tablet and Desktop: Always visible search */}
					<div className="hidden sm:block">
						<form onSubmit={handleSearch} className="flex mx-auto">
							<Input
								type="search"
								placeholder="Search Names"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="flex-1 h-11 bg-white"
								autoComplete="off"
							/>
							<Button
								type="submit"
								className="size-11"
								aria-label="Search"
							>
								{/* <FaSearch /> */}
								Go
							</Button>
							<a
								className="size-11 bg-[#575757] flex items-center justify-center text-white"
								aria-label="Help"
								href="/help/searches"
							>
								<MdHelpCenter className="size-6" />
								{/* <FaSearch /> */}
							</a>
						</form>
					</div>

					{/* Quick search suggestions - could be added later */}
					<div className="hidden text-xs text-gray-500 mt-1 text-center">
						<span>Try: </span>
						<button
							type="button"
							onClick={() => {
								setSearchQuery("Eucalyptus");
								navigate("/search/advanced?q=Eucalyptus");
							}}
							className="text-blue-600 hover:underline touch-manipulation"
						>
							Eucalyptus
						</button>
						<span> • </span>
						<button
							type="button"
							onClick={() => {
								setSearchQuery("Acacia");
								navigate("/search/advanced?q=Acacia");
							}}
							className="text-blue-600 hover:underline touch-manipulation"
						>
							Acacia
						</button>
					</div>
				</div>
			</div>
		</>
	);
};

export default HeaderSearch;
