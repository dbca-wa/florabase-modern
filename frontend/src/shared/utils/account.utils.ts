import type { AccountUser, Role } from "@/shared/types";
import { SITE_TIME_ZONE } from "./date-format.utils";

/** The names the original site shows for each role. */
export const ROLE_NAMES: Record<Role, string> = {
	guest: "Guest",
	user: "User",
	potm_editor: "PotmEditor",
	potm_viewer: "PotmViewer",
	specimen_basic: "SpecimenBasic",
	specimen: "Specimen",
	manager: "Manager",
	admin: "Admin",
};

/** The account's display name: the group name, or the given name and surname. */
export const accountFullName = (
	user: AccountUser,
	surnameFirst = false
): string => {
	if (user.is_group || !user.last_name) return user.group_name ?? "";
	return surnameFirst
		? `${user.last_name} ${user.first_name ?? ""}`.trim()
		: `${user.first_name ?? ""} ${user.last_name}`.trim();
};

/** The lower-case letter the account is filed under in the user list. */
export const filingLetter = (user: AccountUser): string =>
	accountFullName(user, true).charAt(0).toLowerCase();

/** The group account's representative, when one is named. */
export const accountRepresentative = (user: AccountUser): string | null =>
	user.is_group && user.last_name
		? `${user.first_name ? `${user.first_name} ` : ""}${user.last_name}`
		: null;

/** The broadest specimen or user role the account holds. */
export const accountType = (user: AccountUser): string => {
	if (user.roles.includes("specimen")) return ROLE_NAMES.specimen;
	if (user.roles.includes("specimen_basic")) return ROLE_NAMES.specimen_basic;
	if (user.roles.includes("user")) return ROLE_NAMES.user;
	return "Other";
};

export const roleNames = (user: AccountUser): string[] =>
	user.roles.map((role) => ROLE_NAMES[role]);

/** Whether the account lacks details needed to recover a forgotten password. */
export const hasMissingData = (user: AccountUser): boolean =>
	user.emails.length === 0 ||
	!user.address?.street1 ||
	!user.address.suburb ||
	!user.address.state;

export const hasAddress = (user: AccountUser): boolean =>
	Boolean(
		user.address?.street1 &&
		user.address.suburb &&
		user.address.state &&
		user.address.postal_code
	);

/** Paying accounts are the ones with a renewal date. */
export const isPayingCustomer = (user: AccountUser): boolean =>
	user.renew_on !== null;

const DAY = 24 * 60 * 60 * 1000;

/** Whole days from now until the renewal date, negative once it has passed. */
export const daysUntilExpiry = (
	user: AccountUser,
	now: Date = new Date()
): number | null =>
	user.renew_on === null
		? null
		: Math.trunc((new Date(user.renew_on).getTime() - now.getTime()) / DAY);

/** Whether the renewal date has arrived. */
export const needsRenewal = (user: AccountUser, now: Date = new Date()) => {
	const days = daysUntilExpiry(user, now);
	return days !== null && days <= 0;
};

const dateParts = (iso: string, options: Intl.DateTimeFormatOptions) =>
	new Intl.DateTimeFormat("en-AU", {
		timeZone: SITE_TIME_ZONE,
		...options,
	}).format(new Date(iso));

/** "Tuesday, 15 July 2025", as the renewal date is shown. */
export const formatRenewalDate = (iso: string | null): string => {
	if (!iso) return "unknown";
	const weekday = dateParts(iso, { weekday: "long" });
	const date = dateParts(iso, {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
	return `${weekday}, ${date}`;
};

/** "AU$1,100", or null when no amount is set. */
export const formatRenewalAmount = (amount: number | null): string | null =>
	amount === null ? null : `AU$${amount.toLocaleString("en-AU")}`;

/** "Your account is due for renewal on 15 July 2025", with the tense set by the date. */
export const expiryNote = (
	user: AccountUser,
	determiner: "Your" | "This",
	now: Date = new Date()
): string => {
	const days = daysUntilExpiry(user, now) ?? 0;
	const verb = days >= 0 ? "is" : "was";
	const date = user.renew_on
		? dateParts(user.renew_on, {
				day: "numeric",
				month: "long",
				year: "numeric",
			})
		: "an unknown date";
	return `${determiner} account ${verb} due for renewal on ${date}`;
};

/** "14 March 2024 at 09:30:00 AWST (+0800)", as sign up and last seen times are shown. */
export const formatAccountMoment = (iso: string): string => {
	const parts = new Intl.DateTimeFormat("en-AU", {
		timeZone: SITE_TIME_ZONE,
		day: "numeric",
		month: "long",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hourCycle: "h23",
		timeZoneName: "longOffset",
	}).formatToParts(new Date(iso));
	const get = (type: Intl.DateTimeFormatPartTypes) =>
		parts.find((p) => p.type === type)?.value ?? "";
	const offset = get("timeZoneName").replace("GMT", "") || "+00:00";
	const zone = offset === "+08:00" ? "AWST" : `UTC${offset}`;
	return `${get("day")} ${get("month")} ${get("year")} at ${get("hour")}:${get("minute")}:${get("second")} ${zone} (${offset.replace(":", "")})`;
};

export const lastSeenDate = (user: AccountUser): string =>
	user.last_seen_on
		? formatAccountMoment(user.last_seen_on)
		: "No login since April 2014.";

export const signedUpDate = (user: AccountUser): string =>
	user.signed_up_on
		? formatAccountMoment(user.signed_up_on)
		: "Signed up before 24 September 2014";

/** Spaces a telephone number the way the original site does. */
export const formatTelephone = (telephone: string | null): string => {
	const value = (telephone ?? "").replace(/ /g, "");
	if (value.startsWith("+")) {
		return value.replace(/^(\+\d{2,3})(\d)(\d{4})(\d{4})/, "$1 $2 $3 $4");
	}
	if (value.startsWith("04")) {
		return value.replace(/^(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
	}
	if (value.length === 10 && /^\d+$/.test(value)) {
		return value.replace(/^(\d{2})(\d{4})(\d{4})/, "($1) $2 $3");
	}
	return value;
};
