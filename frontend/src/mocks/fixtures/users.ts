import type { AccountUser } from "@/shared/types";

// Named mock accounts covering the main role states. The active account is
// selected by the mock auth handlers (see auth handlers) and defaults to
// standardUser.
export const standardUser: AccountUser = {
	id: 1,
	username: "botanist",
	email: "botanist@example.wa.gov.au",
	first_name: "Test",
	last_name: "User",
	roles: ["user", "specimen_basic"],
	subscription: null,
};

export const specimenSubscriber: AccountUser = {
	id: 2,
	username: "subscriber",
	email: "subscriber@example.wa.gov.au",
	first_name: "Full",
	last_name: "Access",
	roles: ["user", "specimen"],
	subscription: { is_active: true, expires_at: "2027-06-30" },
};

export const adminUser: AccountUser = {
	id: 3,
	username: "admin",
	email: "admin@example.wa.gov.au",
	first_name: "Admin",
	last_name: "User",
	roles: ["user", "manager", "admin", "specimen", "potm_editor"],
	subscription: { is_active: true, expires_at: "2027-06-30" },
};

export const mockUsers: AccountUser[] = [
	standardUser,
	specimenSubscriber,
	adminUser,
];
