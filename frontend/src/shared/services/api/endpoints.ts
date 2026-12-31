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
		SIGN_UP_CONFIRM: "/auth/sign-up/confirm",
		RESET_PASSWORD: "/auth/reset-password",
	},

	// Account self-service
	ACCOUNT: {
		DETAIL: "/account",
		UPDATE: "/account",
		EMAIL: "/account/email",
		EMAIL_CONFIRM: (token: string) => `/account/email/confirm/${token}`,
		PASSWORD: "/account/password",
	},

	// Taxon names (WA Census)
	NAMES: {
		SEARCH: "/names/search",
		CURRENT: "/names/current",
		FAMILY_LETTERS: "/names/family-letters",
		FAMILIES: "/names/families",
		CHILDREN: (id: string | number) => `/names/${id}/children`,
		CURRENCY: (id: string | number) => `/names/${id}/currency`,
		PHOTOS: (id: string | number) => `/names/${id}/photos`,
		KEYS: (id: string | number) => `/names/${id}/keys`,
		CONSERVATION_CODES: "/names/conservation-codes",
		SUPRA_CODES: "/names/supra-codes",
		AREAS: "/names/areas",
		DETAIL: (id: string | number) => `/names/${id}`,
		PROFILE: (id: string | number) => `/names/${id}/profile`,
	},

	// Herbarium specimens (WAHerb)
	SPECIMENS: {
		SEARCH: "/specimens/search",
		BY_NAME: (nameId: string | number) => `/names/${nameId}/specimens`,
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

	// Bioregion outlines drawn beneath every map
	MAPS: {
		REGIONS: (layer: string) => `/map/regions/${layer}`,
	},
	// Identification keys
	KEYS: {
		LIST: "/keys",
		BY_TAXON: (taxon: string | number) => `/keys/taxon/${taxon}`,
		WA_GENERA: "/keys/wa-genera",
		WAGENERA_REFERENCES: "/keys/wagenera/references",
	},

	// Nuytsia journal
	NUYTSIA: {
		HOME: "/nuytsia",
		CURRENT_ISSUE: "/nuytsia/current",
		ISSUES: "/nuytsia/issues",
		VOLUMES: "/nuytsia/volumes",
		VOLUME_DETAIL: (id: string | number) => `/nuytsia/volumes/${id}`,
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
		YEARS: "/statistics/years",
		BY_YEAR: (year: string | number) => `/statistics/${year}`,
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
		MAIL: "/help/mail",
		FORGOTTEN: "/help/forgotten",
		FORGOTTEN_RESET: "/help/forgotten/reset",
	},

	// Site-wide notices shown under the menu bar
	SITE: {
		NOTICES: "/site/notices",
		METRICS: "/site/metrics",
	},
	// Admin
	ADMIN: {
		USERS: "/admin/users",
		USER_DETAIL: (id: string | number) => `/admin/users/${id}`,
		USER_TOGGLE_DISABLED: (id: string | number) =>
			`/admin/users/${id}/toggle-disabled`,
		USER_SEARCH: "/admin/users/search",
		USER_LETTERS: "/admin/users/letters",
		PENDING_APPROVE: (id: string | number) =>
			`/admin/pending-registrations/${id}`,
		RENEWAL_ACTION: (id: string | number, action: string) =>
			`/admin/renewals/${id}/${action}`,
		PENDING_REGISTRATIONS: "/admin/pending-registrations",
		RENEWALS: "/admin/renewals",
	},
} as const;
