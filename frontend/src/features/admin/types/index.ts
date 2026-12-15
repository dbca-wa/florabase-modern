/** The decisions an administrator can make on a pending request for specimen access. */
export const PENDING_TASKS = [
	{ value: "full-with-fee", label: "Accept Full Specimen Access (invoice)" },
	{ value: "full-free", label: "Accept Full Specimen Access (free)" },
	{ value: "basic-with-fee", label: "Accept Basic Specimen Access (invoice)" },
	{ value: "basic-free", label: "Accept Basic Specimen Access (free)" },
	{
		value: "not-accepted-datafile",
		label: "Access Not Accepted (datafile delivery)",
	},
	{ value: "not-accepted", label: "Access Not Accepted" },
] as const;

export type PendingTask = (typeof PENDING_TASKS)[number]["value"];

/** What can be done to a paid account that is due for renewal. */
export type RenewalAction = "send-notice" | "renew" | "cancel";
