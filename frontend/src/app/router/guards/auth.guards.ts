import { rootStore } from "@/app/stores/root.store";
import { LoaderFunctionArgs, redirect } from "react-router";

// Define which routes don't require authentication
const PUBLIC_ROUTES = [
	// Standalone
	"/", // Dashboard.page
	"/403", // Error403.page (forbidden)
	"/help", // Help.page

	// Extra help pages
	"/help/conservation-codes", // HelpConservationCodes.page
	"/help/contact", // HelpContact.page
	"/help/copyright", // HelpCopyright.page
	"/help/docs", // HelpDocs.page
	"/help/glossary", // HelpGlossary.page
	"/help/keys", // HelpKeys.page
	"/help/maps", // HelpMaps.page
	"/help/names", // HelpNames.page
	"/help/photos", // HelpPhotos.page
	"/help/resources", // HelpResources.page
	"/help/searches", // HelpSearches.page
	"/help/searchicons", // HelpSearchIcons.page

	// Find
	"/browse/family", // BrowseInteractiveFlora.page
	"browse/family/SOME_ID_A-Z", // BrowseWAFloraAlphabeticalResultPage
	"/keys", //
	"/search/advanced",

	// Nuytsia
	"/nuytsia", // NuytsiaHome.page
	"/nuytsia/current", // NuytsiaCurrentIssue.page
	"/nuytsia/issues", // NuytsiaIssues.page
	"/nuytsia/search", // SearchNuytsia.page					// Also under find
	"/nuytsia/authors", // NuytsiaAuthors.page
	"/nuytsia/resources", // NuytsiaResources.page
	"/nuytsia/contact", // NuytsiaContact.page

	// Our Flora
	"/in-focus", // FloreInFocus.page
	"/in-focus/SOME_ID", // BlogPost.page (not in nav bar)
	"/statistics", // FloraStatistics.page
	"/projects", // FloraProjects.page
];

// Login, forgot password and signup flow (public)
const AUTH_ROUTES = ["/auth/login", "/auth/sign-up", "/auth/forgot-password"];

const PROTECTED_ROUTES = [
	"/search/specimen",
	"/account",
	"/account-email",
	"/account-password",
];

// Every page under /admin requires a manager or administrator.
const ADMIN_ROUTES = ["/admin"];

// Helper function to check if route is public
const isPublicRoute = (pathname: string): boolean => {
	// First check if it's any other type of route - if so, it's NOT public
	if (
		// isAuthRoute(pathname) ||
		isProtectedRoute(pathname) ||
		isAdminRoute(pathname)
	) {
		return false;
	}

	// Check exact matches first
	if (PUBLIC_ROUTES.includes(pathname) || AUTH_ROUTES.includes(pathname)) {
		return true;
	}

	// Check if pathname starts with any public route + "/"
	return PUBLIC_ROUTES.some((route) => {
		// Avoid matching "/" with everything - only exact match for root
		if (route === "/" && pathname !== "/") {
			return false;
		}
		return pathname.startsWith(route + "/");
	});
};

// Helper function to check if route is auth route
const isAuthRoute = (pathname: string): boolean => {
	return AUTH_ROUTES.includes(pathname) || pathname.startsWith("/auth/");
};

// Helper function to check if route is protected
const isProtectedRoute = (pathname: string): boolean => {
	// Check exact matches first
	if (PROTECTED_ROUTES.includes(pathname)) {
		return true;
	}

	// Check if pathname starts with any protected route + "/"
	return PROTECTED_ROUTES.some((route) => {
		return pathname.startsWith(route + "/");
	});
};

// The specimen database needs a specimen role on top of signing in.
const isSpecimenRoute = (pathname: string): boolean =>
	pathname === "/search/specimen" || pathname.startsWith("/search/specimen/");
// Helper route to check if route is admin only
const isAdminRoute = (pathname: string): boolean => {
	// Check exact matches first
	if (ADMIN_ROUTES.includes(pathname)) {
		return true;
	}

	// Check if pathname starts with any admin route + "/"
	return ADMIN_ROUTES.some((route) => {
		return pathname.startsWith(route + "/");
	});
};

const rootAuthGuard = async ({ request }: LoaderFunctionArgs) => {
	const url = new URL(request.url);
	const pathname = url.pathname;

	try {
		// Wait for store initialisation before making auth decisions.
		await rootStore.initialise();
	} catch (error) {
		// A failed initialisation must not block the app; continue anonymously.
		console.error("[Auth] Store initialisation failed", error);
	}

	const authStore = rootStore.authStore;

	// Public routes - allow access without authentication.
	if (isPublicRoute(pathname)) {
		return null;
	}

	// Auth routes (development only) - redirect signed-in users away.
	if (isAuthRoute(pathname)) {
		if (import.meta.env.DEV) {
			return authStore.isAuthenticated ? redirect("/") : null;
		}
		return redirect("/");
	}

	// Admin routes - require authentication and an admin/manager role.
	if (isAdminRoute(pathname)) {
		if (!authStore.isAuthenticated) {
			const returnTo = encodeURIComponent(pathname + url.search);
			return redirect(`/auth/login?returnTo=${returnTo}`);
		}
		if (!authStore.isManager) {
			return redirect("/403");
		}
		return null;
	}

	// Protected routes - require authentication.
	if (isProtectedRoute(pathname)) {
		if (!authStore.isAuthenticated) {
			const returnTo = encodeURIComponent(pathname + url.search);
			return redirect(`/auth/login?returnTo=${returnTo}`);
		}
		if (isSpecimenRoute(pathname) && !authStore.canSearchSpecimens) {
			return redirect("/403");
		}
		return null;
	}

	// Unknown routes default to public access.
	return null;
};

// Simplified admin guard - now that admin logic is in rootAuthGuard
const adminGuard = async (args: LoaderFunctionArgs) => {
	// Just use the root auth guard since it handles admin routes now
	return await rootAuthGuard(args);
};

// Optional: Create specific guards for different route types
const protectedRouteGuard = async ({ request }: LoaderFunctionArgs) => {
	const url = new URL(request.url);
	const pathname = url.pathname;

	// Only check authentication for routes we know are protected
	if (!isProtectedRoute(pathname)) {
		return null;
	}

	await rootStore.initialise();
	const authStore = rootStore.authStore;

	if (!authStore.isAuthenticated) {
		const returnTo = encodeURIComponent(pathname + url.search);
		return redirect(`/auth/login?returnTo=${returnTo}`);
	}

	return null;
};

export {
	rootAuthGuard,
	adminGuard,
	protectedRouteGuard,
	isPublicRoute,
	isAuthRoute,
	isProtectedRoute,
	isAdminRoute,
};
