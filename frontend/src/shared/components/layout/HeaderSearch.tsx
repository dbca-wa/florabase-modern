import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "../ui";
import { Input } from "../ui/input";
import { cn } from "@/shared/utils";
import { FaSearch } from "react-icons/fa";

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
				`/search/advanced?q=${encodeURIComponent(searchQuery.trim())}`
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
		<div className="bg-white border-b border-gray-200 px-4 py-2">
			<div className="container mx-auto">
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
						<form onSubmit={handleSearch} className="flex gap-2">
							<Input
								id="header-search-input"
								type="search"
								placeholder="Search FloraBase..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="flex-1 min-h-[44px] touch-manipulation"
								autoComplete="off"
							/>
							<Button
								type="submit"
								className="min-h-[44px] min-w-[44px] touch-manipulation"
								aria-label="Search"
							>
								<FaSearch />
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
					<form
						onSubmit={handleSearch}
						className="flex gap-2 max-w-md mx-auto"
					>
						<Input
							type="search"
							placeholder="Search FloraBase..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="flex-1 min-h-[44px]"
							autoComplete="off"
						/>
						<Button
							type="submit"
							className="min-h-[44px] min-w-[44px]"
							aria-label="Search"
						>
							<FaSearch />
						</Button>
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
	);
};

export default HeaderSearch;
