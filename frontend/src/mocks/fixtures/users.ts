import type { AccountUser, Role, UserAddress } from "@/shared/types";

// Made-up accounts that follow the shape of the real user table: person and
// group accounts, each role, a pending registration and paying accounts that
// are due for renewal. Nothing here belongs to a real person.

const address = (suburb: string, postal_code: string): UserAddress => ({
	street1: "1 Example Street",
	street2: null,
	suburb,
	state: "WA",
	postal_code,
	country: "Australia",
});

interface Seed {
	id: number;
	username: string;
	given: string | null;
	surname: string | null;
	roles: Role[];
	requested?: Role | null;
	group?: string;
	enabled?: boolean;
	reviewed?: string | null;
	renewOn?: string | null;
	renewAmount?: number | null;
	confirmed?: boolean;
	suburb?: string;
	/** Created by an administrator rather than by the person signing up. */
	addedBy?: boolean;
	noSecurityQuestion?: boolean;
}
const ADMIN_NAME = "Otto QUINCEY";

const build = (seed: Seed): AccountUser => ({
	id: seed.id,
	username: seed.username,
	email: `${seed.username}@example.com`,
	first_name: seed.given,
	last_name: seed.surname,
	roles: seed.roles,
	subscription:
		seed.renewOn && seed.roles.includes("specimen")
			? { is_active: seed.enabled !== false, expires_at: seed.renewOn }
			: null,
	is_enabled: seed.enabled !== false,
	is_group: Boolean(seed.group),
	group_name: seed.group ?? null,
	requested_role: seed.requested ?? null,
	signed_up_on: "2024-03-14",
	last_seen_on: "2025-06-02",
	role_reviewed_on: seed.reviewed ?? null,
	telephone: "0400 000 000",
	address: address(seed.suburb ?? "Perth", "6000"),
	has_security_question: !seed.noSecurityQuestion,
	added_by: seed.addedBy ? ADMIN_NAME : null,
	added_on: seed.addedBy ? "2024-03-14" : null,
	updated_by: seed.reviewed ? ADMIN_NAME : null,
	updated_on: seed.reviewed ?? null,
	emails: [
		{
			id: seed.id,
			email_address: `${seed.username}@example.com`,
			is_primary: true,
			confirmed_on: seed.confirmed === false ? null : "2024-03-14",
		},
	],
	renew_on: seed.renewOn ?? null,
	renew_amount: seed.renewAmount ?? null,
});

// Named accounts covering the main role states. The active account is chosen
// by the mock auth handlers and every visit starts anonymous.
export const standardUser = build({
	id: 1,
	username: "taplow.jed",
	given: "Jed",
	surname: "TAPLOW",
	roles: ["user", "specimen_basic"],
	reviewed: "2024-04-01",
});
export const specimenSubscriber = build({
	id: 2,
	username: "marlowe.ida",
	given: "Ida",
	surname: "MARLOWE",
	roles: ["user", "specimen"],
	reviewed: "2024-04-01",
	renewOn: "2099-06-30",
	renewAmount: 55,
});
export const adminUser = build({
	id: 3,
	username: "quincey.otto",
	given: "Otto",
	surname: "QUINCEY",
	roles: ["user", "manager", "admin", "specimen", "potm_editor"],
	reviewed: "2024-01-10",
});
export const plainUser = build({
	id: 4,
	username: "bramley.wren",
	given: "Wren",
	surname: "BRAMLEY",
	roles: ["user"],
});

export const mockUsers: AccountUser[] = [
	standardUser,
	specimenSubscriber,
	adminUser,
	plainUser,
	// Waiting for a reviewer to grant the specimen role they asked for.
	build({
		id: 5,
		username: "fenwick.pia",
		given: "Pia",
		surname: "FENWICK",
		roles: ["user"],
		requested: "specimen",
	}),
	build({
		id: 6,
		username: "holloway.hugo",
		addedBy: true,
		given: "Hugo",
		surname: "HOLLOWAY",
		roles: ["user"],
		requested: "specimen_basic",
	}),
	// Not yet confirmed their email address, so not offered for review.
	build({
		id: 7,
		username: "penrose.nell",
		given: "Nell",
		surname: "PENROSE",
		roles: ["user"],
		requested: "specimen",
		confirmed: false,
		noSecurityQuestion: true,
	}),
	// Paying accounts due for renewal.
	build({
		id: 8,
		username: "salter.rex",
		given: "Rex",
		surname: "SALTER",
		roles: ["user", "specimen"],
		reviewed: "2023-08-01",
		renewOn: "2025-07-15",
		renewAmount: 55,
	}),
	build({
		id: 9,
		username: "trevena.zara",
		given: "Zara",
		surname: "TREVENA",
		roles: ["user", "specimen"],
		reviewed: "2023-05-01",
		renewOn: "2025-06-20",
		renewAmount: 110,
	}),
	// A group account, a disabled account and editors.
	build({
		id: 10,
		username: "wyndham.group",
		given: null,
		surname: null,
		group: "Wyndham Field Naturalists",
		roles: ["user", "specimen_basic"],
		reviewed: "2024-02-02",
		suburb: "Albany",
	}),
	build({
		id: 11,
		username: "ashby.finn",
		given: "Finn",
		surname: "ASHBY",
		roles: ["user"],
		enabled: false,
	}),
	build({
		id: 12,
		username: "corrie.lotte",
		given: "Lotte",
		surname: "CORRIE",
		roles: ["user", "potm_editor"],
		reviewed: "2022-11-11",
	}),
	build({
		id: 13,
		username: "brindle.milo",
		given: "Milo",
		surname: "BRINDLE",
		roles: ["user", "manager"],
		reviewed: "2022-11-11",
	}),
];
