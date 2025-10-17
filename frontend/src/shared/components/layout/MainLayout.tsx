import { Outlet } from "react-router-dom";
import Nav from "./Nav";
import ContentContainer from "./ContentContainer";
import Footer from "./Footer";
import HeaderSearch from "./HeaderSearch";
import { useUIStore } from "@/app/providers/store.provider";
import { cn } from "@/shared/utils";
import { observer } from "mobx-react-lite";

const MainLayout = observer(() => {
	const uiStore = useUIStore();

	// Calculate dynamic top padding based on nav height
	const getTopPadding = () => {
		if (uiStore.isMobile && uiStore.isHamburgerMenuOpen) {
			// Base nav height (56px) + mobile menu content + HeaderSearch
			return "pt-[200px]"; // Approximate height for mobile menu expanded
		}
		return "pt-14"; // Standard nav height (56px)
	};

	return (
		<div className="min-h-screen h-full w-full overflow-x-hidden flex flex-col justify-between">
			<div className="fixed top-0 left-0 right-0 z-50 border-b border-border select-none">
				<Nav />
			</div>

			{/* Content with dynamic top padding to account for fixed nav and mobile menu */}
			<div
				className={cn(
					"bottom-0 flex-1 text-[rgb(0,5,1)] flex flex-col justify-between h-full transition-all duration-300",
					getTopPadding()
				)}
			>
				<HeaderSearch />

				<ContentContainer>
					<Outlet />
				</ContentContainer>

				<Footer />
			</div>
		</div>
	);
});

export default MainLayout;
