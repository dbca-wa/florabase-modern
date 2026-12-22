// router.tsx with public and protected route separation
import {
	redirect,
	type LoaderFunctionArgs,
	type RouteObject,
} from "react-router";
import { rootAuthGuard, adminGuard } from "@/app/router/guards/auth.guards";
import { rootStore } from "@/app/stores/root.store";

// Layouts
import MainLayout from "@/shared/components/layout/MainLayout";

// Error
import ErrorPage from "@/shared/components/layout/ErrorPage";

// Public Pages
import DashboardPage from "@/pages/Dashboard.page";
import Error403Page from "@/pages/Error403.page";
import Error404Page from "@/pages/Error404.page";
import {
	Error400Page,
	Error401Page,
	Error500Page,
} from "@/shared/components/feedback/ErrorStatus";

import HelpPage from "@/pages/help/Help.page";
import HelpConservationCodesPage from "@/pages/help/HelpConservationCodes.page";
import HelpContactPage from "@/pages/help/HelpContact.page";
import HelpCopyrightPage from "@/pages/help/HelpCopyright.page";
import HelpDocsPage from "@/pages/help/HelpDocs.page";
import HelpSearchIconsPage from "@/pages/help/HelpSearchIcons.page";
import HelpSearchesPage from "@/pages/help/HelpSearches.page";
import HelpResourcesPage from "@/pages/help/HelpResources.page";
import HelpNamesPage from "@/pages/help/HelpNames.page";
import HelpPhotosPage from "@/pages/help/HelpPhotos.page";
import HelpMapsPage from "@/pages/help/HelpMaps.page";
import HelpKeysPage from "@/pages/help/HelpKeys.page";
import HelpGlossaryPage from "@/pages/help/HelpGlossary.page";
import HelpFixNamePage from "@/pages/help/HelpFixName.page";
import HelpMailPage from "@/pages/help/HelpMail.page";
import HelpMailCompletePage from "@/pages/help/HelpMailComplete.page";
import HelpFixNameCompletePage from "@/pages/help/HelpFixNameComplete.page";
import HelpPrivacyPage from "@/pages/help/HelpPrivacy.page";
import HelpForgottenPage from "@/pages/help/HelpForgotten.page";
import HelpForgottenRequestedPage from "@/pages/help/HelpForgottenRequested.page";
import HelpForgottenResetPage from "@/pages/help/HelpForgottenReset.page";
import HelpForgottenCompletedPage from "@/pages/help/HelpForgottenCompleted.page";

import NuytsiaArticleDetailPage from "@/pages/nuytsia/NuytsiaArticleDetail.page";
import NuytsiaIssueDetailPage from "@/pages/nuytsia/NuytsiaIssueDetail.page";

import BrowseKeysByTaxonPage from "@/pages/find/BrowseKeysByTaxon.page";
import BrowseKeyWageneraPage from "@/pages/find/BrowseKeyWagenera.page";

import NuytsiaVolumeDetailPage from "@/pages/nuytsia/NuytsiaVolumeDetail.page";
import NuytsiaHomePage from "@/pages/nuytsia/NuytsiaHome.page";
import NuytsiaCurrentIssuePage from "@/pages/nuytsia/NuytsiaCurrentIssue.page";
import NuytsiaIssuesPage from "@/pages/nuytsia/NuytsiaIssues.page";
import SearchNuytsiaPage from "@/pages/nuytsia/SearchNuytsia.page";
import NuytsiaAuthorsPage from "@/pages/nuytsia/NuytsiaAuthors.page";
import NuytsiaResourcesPage from "@/pages/nuytsia/NuytsiaResources.page";
import NuytsiaContactPage from "@/pages/nuytsia/NuytsiaContact.page";

import BrowseWAFlora from "@/pages/find/BrowseWAFlora.page";
import BrowseInteractiveFloraKeysPage from "@/pages/find/BrowseInteractiveFloraKeys.page";
import SearchWAFloraPage from "@/pages/find/SearchWAFlora.page";
import SearchNameResultPage from "@/pages/find/SearchNameResult.page";
import SearchCurrentPage from "@/pages/find/SearchCurrent.page";
import BrowseProfilePage from "@/pages/find/BrowseProfile.page";
import BrowseImagePage from "@/pages/find/BrowseImage.page";

import FloraInFocusPage from "@/pages/flora/FloraInFocus.page";
import BlogPostPage from "@/pages/BlogPost.page";
import FloraStatisticsPage from "@/pages/flora/FloraStatistics.page";
import FloraProjectsPage from "@/pages/flora/FloraProjects.page";

// Auth Pages
import LoginPage from "@/pages/auth/Login.page";
import SignUpPage from "@/pages/auth/SignUp.page";
import SignUpCompletePage from "@/pages/auth/SignUpComplete.page";
import SignUpConfirmPage from "@/pages/auth/SignUpConfirm.page";
import ForgotPasswordPage from "@/pages/auth/ForgotPassword.page";

// Protected Pages
import SearchHerbariumPage from "@/pages/find/SearchHerbarium.page";
import AccountPage from "@/pages/account/Account.page";
import AccountEmailPage from "@/pages/account/AccountEmail.page";
import AccountPasswordPage from "@/pages/account/AccountPassword.page";

// Admin Pages
import AdminDashboard from "@/pages/admin/AdminDashboard.page";
import AdminSearchUsersPage from "@/pages/admin/AdminSearchUsers.page";
import AdminUsersPage from "@/pages/admin/AdminUsers.page";
import AdminUserDetailPage from "@/pages/admin/AdminUserDetail.page";
import AdminRenewalsPage from "@/pages/admin/AdminRenewals.page";
import AdminPendingRegistrationPage from "@/pages/admin/AdminPendingRegistration.page";
import BrowseWAFloraAlphabeticalResultPage from "@/pages/find/BrowseWAFloraAlphabeticalResult.page";

/** A loader that sends the visitor to another path, keeping the query string. */
const redirectTo =
	(target: string | ((params: LoaderFunctionArgs["params"]) => string)) =>
	({ request, params }: LoaderFunctionArgs) => {
		const { search } = new URL(request.url);
		const path = typeof target === "function" ? target(params) : target;
		return redirect(`${path}${search}`);
	};

/** Ends the session, as visiting the original sign out address did, then shows the home page. */
const signOutLoader = async () => {
	await rootStore.authStore.endSession();
	return redirect("/");
};
/**
 * Addresses used by the original site that have a different home here. Each
 * one redirects so existing bookmarks and external links keep working.
 */
const legacyRoutes: RouteObject[] = [
	{ path: "signin", loader: redirectTo("/auth/login") },
	{ path: "signup", loader: redirectTo("/auth/sign-up") },
	{ path: "signup/complete", loader: redirectTo("/auth/sign-up/complete") },
	{ path: "signup-confirm", loader: redirectTo("/auth/sign-up/confirm") },
	{ path: "account-password/edit", loader: redirectTo("/account-password") },
	{ path: "account-email/add", loader: redirectTo("/account-email") },
	{ path: "signout", loader: signOutLoader },
	{
		path: "browse/photo/:id",
		loader: redirectTo((p) => `/browse/image/${p.id}`),
	},
	{ path: "browse/key/:id", loader: redirectTo((p) => `/keys/taxon/${p.id}`) },
];

export const routes: RouteObject[] = [
	{
		path: "/",
		loader: rootAuthGuard, // Apply unified guard to all routes
		errorElement: <ErrorPage />,
		children: [
			// Public routes - no authentication required
			{
				element: <MainLayout />, // Layout for public pages (different header/footer)
				children: [
					{ index: true, element: <DashboardPage /> }, // Landing/home page
					{ path: "400", element: <Error400Page /> },
					{ path: "401", element: <Error401Page /> },
					{ path: "403", element: <Error403Page /> },
					{ path: "404", element: <Error404Page /> },
					{ path: "500", element: <Error500Page /> },
					...legacyRoutes,

					// Help Pages
					{
						path: "help",
						children: [
							{
								index: true,
								element: <HelpPage />, // Main help page
							},
							// Nested help routes
							{
								path: "conservation-codes",
								element: <HelpConservationCodesPage />,
							},
							{ path: "contact", element: <HelpContactPage /> },
							{
								path: "copyright",
								element: <HelpCopyrightPage />,
							},
							{ path: "docs", element: <HelpDocsPage /> },
							{ path: "glossary", element: <HelpGlossaryPage /> },
							{ path: "keys", element: <HelpKeysPage /> },
							{ path: "maps", element: <HelpMapsPage /> },
							{ path: "names", element: <HelpNamesPage /> },
							{ path: "photos", element: <HelpPhotosPage /> },
							{
								path: "resources",
								element: <HelpResourcesPage />,
							},
							{ path: "searches", element: <HelpSearchesPage /> },
							{
								path: "searchicons",
								element: <HelpSearchIconsPage />,
							},
							{ path: "privacy", element: <HelpPrivacyPage /> },
							{
								path: "fixname/complete",
								element: <HelpFixNameCompletePage />,
							},
							{ path: "fixname/:id", element: <HelpFixNamePage /> },
							{ path: "mail", element: <HelpMailPage /> },
							{ path: "mail/complete", element: <HelpMailCompletePage /> },
							{ path: "forgotten", element: <HelpForgottenPage /> },
							{
								path: "forgotten/requested",
								element: <HelpForgottenRequestedPage />,
							},
							{ path: "forgotten/reset", element: <HelpForgottenResetPage /> },
							{
								path: "forgotten/completed",
								element: <HelpForgottenCompletedPage />,
							},
						],
					},

					// Nuytsia Pages
					{
						path: "nuytsia",
						children: [
							{
								index: true,
								element: <NuytsiaHomePage />,
							},
							{
								path: "current",
								element: <NuytsiaCurrentIssuePage />,
							},
							{
								path: "issues",
								element: <NuytsiaIssuesPage />,
							},
							{
								path: "search",
								element: <SearchNuytsiaPage />,
							},
							{
								path: "authors",
								element: <NuytsiaAuthorsPage />,
							},
							{
								path: "resources",
								element: <NuytsiaResourcesPage />,
							},
							{
								path: "contact",
								element: <NuytsiaContactPage />,
							},
							{
								path: "article/:id",
								element: <NuytsiaArticleDetailPage />,
							},
							{
								path: "issues/:id",
								element: <NuytsiaIssueDetailPage />,
							},
							{
								path: "volumes/:id",
								element: <NuytsiaVolumeDetailPage />,
							},
						],
					},

					// Find pages
					{
						path: "browse/family",
						element: <BrowseWAFlora />,
					},
					{
						path: "browse/family/:id",
						element: <BrowseWAFloraAlphabeticalResultPage />,
					},
					{
						path: "browse/profile/:id",
						element: <BrowseProfilePage />,
					},
					{
						path: "browse/image/:id",
						element: <BrowseImagePage />,
					},
					{
						path: "keys",
						element: <BrowseInteractiveFloraKeysPage />,
					},
					{
						path: "keys/taxon/:taxon?",
						element: <BrowseKeysByTaxonPage />,
					},
					{
						path: "keys/wagenera",
						element: <BrowseKeyWageneraPage />,
					},
					// TODO: Double-check if keys has an additional route
					{
						path: "search/advanced",
						element: <SearchWAFloraPage />,
					},
					{
						path: "search/quick",
						element: <SearchNameResultPage />,
					},
					{
						path: "search/current/:id?",
						element: <SearchCurrentPage />,
					},
					// search/specimen is protected
					// nuytsia link already accounted for

					// Our Flora pages
					{
						path: "in-focus",
						element: <FloraInFocusPage />,
					},
					{
						path: "in-focus/tag/:tag",
						element: <FloraInFocusPage />,
					},
					{
						path: "in-focus/:id",
						element: <BlogPostPage />,
					},
					{
						path: "statistics/:year?",
						element: <FloraStatisticsPage />,
					},
					{
						path: "keys/wagenera/references",
						element: <BrowseKeyWageneraPage />,
					},
					{
						path: "projects",
						element: <FloraProjectsPage />,
					},
					{ path: "*", element: <Error404Page /> },
				],
			},

			// Auth routes - only show in development (or adjust for production)
			...(import.meta.env.DEV
				? [
						{
							path: "auth",
							element: <MainLayout />,
							children: [
								{ path: "login", element: <LoginPage /> },
								{ path: "sign-up", element: <SignUpPage /> },
								{ path: "sign-up/complete", element: <SignUpCompletePage /> },
								{ path: "sign-up/confirm", element: <SignUpConfirmPage /> },
								{
									path: "forgot-password",
									element: <ForgotPasswordPage />,
								},
							],
						},
					]
				: []),

			// Protected routes (require authentication)
			{
				element: <MainLayout />,
				children: [
					{
						path: "search/specimen",
						element: <SearchHerbariumPage />,
					},
					{ path: "account", element: <AccountPage /> },
					{ path: "account-email", element: <AccountEmailPage /> },
					{
						path: "account-password",
						element: <AccountPasswordPage />,
					},
				],
			},

			// Admin routes (require admin role)
			{
				path: "admin",
				loader: adminGuard,
				element: <MainLayout />,
				children: [
					{ index: true, element: <AdminDashboard /> },
					{
						path: "pending-registration",
						element: <AdminPendingRegistrationPage />,
					},
					{
						path: "pending-registrations",
						element: <AdminPendingRegistrationPage />,
					},
					{ path: "renewals", element: <AdminRenewalsPage /> },
					{ path: "search-users", element: <AdminSearchUsersPage /> },
					{ path: "users", element: <AdminUsersPage /> },
					{ path: "users/:id", element: <AdminUserDetailPage /> },
				],
			},
		],
	},
];
