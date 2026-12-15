import type { AddEmailValues, ChangePasswordValues } from "../schemas";

/** Adds an email address to the signed-in account; a confirmation is sent to it. */
export type AddEmailPayload = AddEmailValues;

/** Changes the signed-in account's password; the account is then signed out. */
export type ChangePasswordPayload = ChangePasswordValues;
