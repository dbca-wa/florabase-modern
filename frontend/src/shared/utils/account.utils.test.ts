import { describe, expect, it } from "vitest";
import {
	adminUser,
	mockUsers,
	specimenSubscriber,
	standardUser,
} from "@/mocks/fixtures/users";
import {
	accountFullName,
	accountRepresentative,
	accountType,
	daysUntilExpiry,
	expiryNote,
	filingLetter,
	formatAccountMoment,
	formatRenewalAmount,
	formatRenewalDate,
	formatTelephone,
	hasMissingData,
	needsRenewal,
	roleNames,
} from "./account.utils";

const group = mockUsers.find((u) => u.is_group)!;

describe("account names", () => {
	it("uses the given name and surname for people", () => {
		expect(accountFullName(standardUser)).toBe("Jed TAPLOW");
		expect(accountFullName(standardUser, true)).toBe("TAPLOW Jed");
		expect(filingLetter(standardUser)).toBe("t");
	});

	it("uses the group name for groups", () => {
		expect(accountFullName(group)).toBe("Wyndham Field Naturalists");
		expect(filingLetter(group)).toBe("w");
		expect(accountRepresentative(group)).toBeNull();
		expect(
			accountRepresentative({
				...group,
				first_name: "Jed",
				last_name: "TAPLOW",
			})
		).toBe("Jed TAPLOW");
	});
});

describe("roles", () => {
	it("names the broadest specimen role as the account type", () => {
		expect(accountType(standardUser)).toBe("SpecimenBasic");
		expect(accountType(specimenSubscriber)).toBe("Specimen");
		expect(accountType({ ...standardUser, roles: ["manager"] })).toBe("Other");
	});

	it("uses the original role names", () => {
		expect(roleNames(adminUser)).toEqual([
			"User",
			"Manager",
			"Admin",
			"Specimen",
			"PotmEditor",
		]);
	});
});

describe("renewals", () => {
	const now = new Date("2025-07-01T00:00:00Z");
	const due = { ...specimenSubscriber, renew_on: "2025-06-20" };

	it("counts the days to the renewal date", () => {
		expect(
			daysUntilExpiry({ ...due, renew_on: "2025-07-11T00:00:00Z" }, now)
		).toBe(10);
		expect(daysUntilExpiry(standardUser, now)).toBeNull();
	});

	it("marks passed renewal dates", () => {
		expect(needsRenewal(due, now)).toBe(true);
		expect(needsRenewal(specimenSubscriber, now)).toBe(false);
	});

	it("words the expiry note in the right tense", () => {
		expect(expiryNote(due, "Your", now)).toBe(
			"Your account was due for renewal on 20 June 2025"
		);
		expect(expiryNote(specimenSubscriber, "This", now)).toBe(
			"This account is due for renewal on 30 June 2099"
		);
	});

	it("formats the renewal date and amount", () => {
		expect(formatRenewalDate("2025-07-15")).toBe("Tuesday, 15 July 2025");
		expect(formatRenewalDate(null)).toBe("unknown");
		expect(formatRenewalAmount(1100)).toBe("AU$1,100");
		expect(formatRenewalAmount(null)).toBeNull();
	});
});

describe("formatting", () => {
	it("formats moments in the site's time zone", () => {
		expect(formatAccountMoment("2024-03-14T01:30:05Z")).toBe(
			"14 March 2024 at 09:30:05 AWST (+0800)"
		);
	});

	it.each([
		["0400000000", "0400 000 000"],
		["0892190000", "(08) 9219 0000"],
		["+61400000000", "+61 4 0000 0000"],
		["12345", "12345"],
	])("spaces %s as %s", (raw, spaced) => {
		expect(formatTelephone(raw)).toBe(spaced);
	});

	it("notices missing recovery details", () => {
		expect(hasMissingData(standardUser)).toBe(false);
		expect(hasMissingData({ ...standardUser, emails: [] })).toBe(true);
		expect(hasMissingData({ ...standardUser, address: null })).toBe(true);
	});
});
