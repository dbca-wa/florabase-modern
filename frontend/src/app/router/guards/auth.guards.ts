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

const ADMIN_ROUTES = [
	"/admin/pending-registration",
	"/admin/renewals",
	"/admin/search-users",
	"/admin/users",
];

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

	console.log("[RootAuthGuard] Checking path:", { pathname });

	try {
		// Wait for store initialisation before making auth decisions
		await rootStore.initialise();
	} catch (error) {
		// Don't let API failures block the app
		console.log(
			"[RootAuthGuard] Store initialisation failed, but continuing with auth check",
			{ error }
		);
	}

	const authStore = rootStore.authStore;

	console.log("[RootAuthGuard] After initialisation", {
		isInitialised: authStore.isInitialised,
		isAuthenticated: authStore.isAuthenticated,
		hasUser: !!authStore.user,
		pathname,
		isPublic: isPublicRoute(pathname),
		isAuth: isAuthRoute(pathname),
		isProtected: isProtectedRoute(pathname),
		isAdmin: isAdminRoute(pathname),
	});

	// Handle public routes - allow access without authentication
	if (isPublicRoute(pathname)) {
		console.log("[RootAuthGuard] Public route, allowing access");
		return null;
	}

	// Handle auth routes
	if (isAuthRoute(pathname)) {
		console.log("[RootAuthGuard] Checking auth route access");

		if (process.env.NODE_ENV === "development") {
			if (authStore.isAuthenticated) {
				console.log(
					"[RootAuthGuard] User authenticated, redirecting from auth page to home"
				);
				return redirect("/");
			}
			console.log(
				"[RootAuthGuard] User not authenticated, allowing access to auth pages"
			);
			return null;
		} else {
			// In production, you might not want local auth routes
			console.log(
				"[RootAuthGuard] Auth routes not available in production"
			);
			return redirect("/");
		}
	}

	// Handle admin routes - require authentication AND admin role
	if (isAdminRoute(pathname)) {
		console.log("[RootAuthGuard] Admin route detected");

		if (!authStore.isAuthenticated) {
			console.log(
				"[RootAuthGuard] Admin route requires authentication, redirecting to login"
			);
			const returnTo = encodeURIComponent(pathname + url.search);
			return redirect(`/auth/login?returnTo=${returnTo}`);
		}

		if (!authStore.isManager) {
			console.log(
				"[RootAuthGuard] User lacks admin/manager role, showing forbidden"
			);
			return redirect("/403");
		}

		console.log("[RootAuthGuard] Admin access granted");
		return null;
	}

	// Handle protected routes - require authentication
	if (isProtectedRoute(pathname)) {
		console.log("[RootAuthGuard] Protected route detected");

		if (!authStore.isAuthenticated) {
			console.log(
				"[RootAuthGuard] Protected route requires authentication, redirecting to login"
			);
			const returnTo = encodeURIComponent(pathname + url.search);
			return redirect(`/auth/login?returnTo=${returnTo}`);
		}

		console.log(
			"[RootAuthGuard] User authenticated, allowing access to protected route"
		);
		return null;
	}

	// For any other routes not explicitly defined, default to public access
	console.log("[RootAuthGuard] Unknown route, defaulting to public access");
	return null;
};

// Simplified admin guard - now that admin logic is in rootAuthGuard
const adminGuard = async ({ request }: LoaderFunctionArgs) => {
	// Just use the root auth guard since it handles admin routes now
	return await rootAuthGuard({ request });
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
