import { Outlet } from "react-router";
import Nav from "./Nav";
import SiteNotices from "./SiteNotices";
import HeaderSearch from "./HeaderSearch";
import ContentContainer from "./ContentContainer";
import Footer from "./Footer";

/** The frame around every public page: menu bar, notices, search band and footer. */
const MainLayout = () => (
	<>
		<a
			href="#main-content"
			className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-[2000] focus:bg-white focus:p-2"
		>
			Skip to main content
		</a>
		<Nav />
		<SiteNotices />
		<HeaderSearch />
		<ContentContainer>
			<Outlet />
		</ContentContainer>
		<Footer />
	</>
);

export default MainLayout;
