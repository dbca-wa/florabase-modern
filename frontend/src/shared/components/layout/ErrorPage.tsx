import { isRouteErrorResponse, useRouteError } from "react-router";
import {
	Error400Page,
	Error401Page,
	Error403Page,
	Error404Page,
	Error500Page,
} from "@/shared/components/feedback/ErrorStatus";
import Nav from "./Nav";
import SiteNotices from "./SiteNotices";
import HeaderSearch from "./HeaderSearch";
import Footer from "./Footer";

const PAGES = {
	400: Error400Page,
	401: Error401Page,
	403: Error403Page,
	404: Error404Page,
} as const;

const isKnownStatus = (status: number): status is keyof typeof PAGES =>
	status in PAGES;

/**
 * Shown when a route fails to load or render: the site frame around the error
 * page for the response status, or the server error page for anything else.
 */
const ErrorPage = () => {
	const error = useRouteError();
	const status = isRouteErrorResponse(error) ? error.status : 500;
	const Page = isKnownStatus(status) ? PAGES[status] : Error500Page;
	return (
		<>
			<Nav />
			<SiteNotices />
			<HeaderSearch />
			<Page />
			<Footer />
		</>
	);
};

export default ErrorPage;
