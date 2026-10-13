// API endpoint URL constants, grouped by functional area.
//
// The `/api/v1` prefix lives in the base URL (see config.ts), so paths here start
// at the resource. This is the single place the backend URL surface is defined.

export const ENDPOINTS = {
	// Authentication and account session
	AUTH: {
		LOGIN: "/auth/login",
		LOGOUT: "/auth/logout",
		ME: "/auth/me",
		SIGN_UP: "/auth/sign-up",
		FORGOT_PASSWORD: "/auth/forgot-password",
	},

	// Account self-service
	ACCOUNT: {
		DETAIL: "/account",
		UPDATE: "/account",
		EMAIL: "/account/email",
		PASSWORD: "/account/password",
	},

	// Taxon names (WA Census)
	NAMES: {
		SEARCH: "/names/search",
		CURRENT: "/names/current",
		DETAIL: (id: string | number) => `/names/${id}`,
		PROFILE: (id: string | number) => `/names/${id}/profile`,
	},

	// Herbarium specimens (WAHerb)
	SPECIMENS: {
		SEARCH: "/specimens/search",
		DETAIL: (id: string | number) => `/specimens/${id}`,
	},

	// Descriptive catalogue
	DESCRIPTIONS: {
		DETAIL: (nameId: string | number) => `/names/${nameId}/description`,
	},

	// Distribution and mapping
	DISTRIBUTIONS: {
		BY_NAME: (nameId: string | number) => `/names/${nameId}/distribution`,
		MAP_FEATURES: (nameId: string | number) => `/names/${nameId}/map/features`,
		MAP_POLYGONS: (nameId: string | number) => `/names/${nameId}/map/polygons`,
	},

	// Identification keys
	KEYS: {
		LIST: "/keys",
		BY_TAXON: (taxon: string | number) => `/keys/taxon/${taxon}`,
		WA_GENERA: "/keys/wa-genera",
	},

	// Nuytsia journal
	NUYTSIA: {
		HOME: "/nuytsia",
		CURRENT_ISSUE: "/nuytsia/current",
		ISSUES: "/nuytsia/issues",
		ISSUE_DETAIL: (id: string | number) => `/nuytsia/issues/${id}`,
		ARTICLE_DETAIL: (id: string | number) => `/nuytsia/articles/${id}`,
		AUTHORS: "/nuytsia/authors",
		RESOURCES: "/nuytsia/resources",
		SEARCH: "/nuytsia/search",
	},

	// In Focus (Plant of the Month) posts
	IN_FOCUS: {
		LIST: "/in-focus",
		DETAIL: (id: string | number) => `/in-focus/${id}`,
		TAGS: "/in-focus/tags",
	},

	// Flora statistics
	STATISTICS: {
		SUMMARY: "/statistics",
	},

	// Projects
	PROJECTS: {
		LIST: "/projects",
		DETAIL: (slug: string) => `/projects/${slug}`,
	},

	// Help and feedback
	HELP: {
		FIX_NAME: "/help/fix-name",
		CONTACT: "/help/contact",
	},

	// Site-wide notices shown under the menu bar
	SITE: {
		NOTICES: "/site/notices",
	},
	// Admin
	ADMIN: {
		USERS: "/admin/users",
		USER_DETAIL: (id: string | number) => `/admin/users/${id}`,
		PENDING_REGISTRATIONS: "/admin/pending-registrations",
		RENEWALS: "/admin/renewals",
	},
} as const;
