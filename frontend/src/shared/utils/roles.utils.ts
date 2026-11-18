import type { AccountUser, Role } from "@/shared/types";

// Role membership helpers. The backend assigns roles; these read them so the
// store, guards, and pages make access decisions in one consistent place.

export const hasRole = (user: AccountUser | null, role: Role): boolean =>
	!!user && user.roles.includes(role);

export const hasAnyRole = (user: AccountUser | null, roles: Role[]): boolean =>
	!!user && roles.some((role) => user.roles.includes(role));

export const isAdmin = (user: AccountUser | null): boolean =>
	hasRole(user, "admin");

export const isManager = (user: AccountUser | null): boolean =>
	hasAnyRole(user, ["admin", "manager"]);

export const isPotmEditor = (user: AccountUser | null): boolean =>
	hasAnyRole(user, ["admin", "manager", "potm_editor"]);

/**
 * Full specimen access (precise coordinates for sensitive taxa) requires the
 * SPECIMEN role. An active subscription alone is not sufficient, but the backend
 * ties the two together; managers and admins always qualify.
 */
export const canViewFullSpecimen = (user: AccountUser | null): boolean => {
	if (!user) return false;
	if (isManager(user)) return true;
	if (!hasRole(user, "specimen")) return false;
	// If a subscription is present it must be active; absence means role-only access.
	return user.subscription ? user.subscription.is_active : true;
};

/** The specimen database is open to holders of either specimen role. */
export const canSearchSpecimens = (user: AccountUser | null): boolean =>
	hasAnyRole(user, ["specimen", "specimen_basic"]);
