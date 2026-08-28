// Identification-key shapes returned by the backend.

/** A key in the list of available identification keys. */
export interface KeyListItem {
	id: number;
	title: string;
	/** The taxon (e.g. genus name or "wa-genera") the key covers. */
	taxon: string;
	description?: string;
	category?: string;
}

/** The interactive "Key to WA Genera" resource. Leads drive the stepper. */
export interface WaGeneraKey {
	id: number;
	title: string;
	leads: WaGeneraLead[];
}

export interface WaGeneraLead {
	id: number;
	text: string;
}
