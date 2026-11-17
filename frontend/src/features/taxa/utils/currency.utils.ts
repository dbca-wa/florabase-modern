import type { Name, XRef } from "@/shared/types";

/** The address of the currency page for a name. */
export const currencyLink = (id: number): string => `/search/current/${id}`;

/** Whether any cross-reference points forward from this name to a newer one. */
export const hasForwardReference = (xrefs: XRef[], nameId: number): boolean =>
	xrefs.some((xref) => xref.old_name.id === nameId);

/**
 * The curator's note on a name is shown only for a non-current name that has
 * no cross-references, or none that lead on to a newer name.
 */
export const showNameComment = (
	name: Name,
	comments: string | null,
	xrefs: XRef[]
): boolean =>
	!!comments?.trim() &&
	!name.is_current &&
	(xrefs.length === 0 || !hasForwardReference(xrefs, name.id));

/** Where the backward control goes: to the old name, when this name is the new one. */
export const backwardLink = (xref: XRef, nameId: number): string | null =>
	xref.new_name?.id === nameId ? currencyLink(xref.old_name.id) : null;

/** Where the forward control goes: to the new name, when this name is the old one. */
export const forwardLink = (xref: XRef, nameId: number): string | null =>
	xref.old_name.id === nameId && xref.new_name
		? currencyLink(xref.new_name.id)
		: null;

/** The parts of the sentence under the name's heading. */
export const currencyStatement = (
	isCurrent: boolean,
	hasReferences: boolean
): { status: string; followUp: string } => ({
	status: isCurrent ? "current" : "not current",
	followUp: hasReferences
		? "The available references for this name are below."
		: "There are no further references for this name.",
});
