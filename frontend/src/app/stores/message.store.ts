import { action, computed, makeObservable, observable } from "mobx";

export type PageMessageLevel = "info" | "warning" | "danger" | "success";

export interface PageMessage {
	level: PageMessageLevel;
	title?: string;
	text: string;
}

/**
 * Holds the single message shown in the box at the top of a page, like the
 * flash message the original site keeps in the session. A message appears on
 * the page that raised it or, when it is carried over, on the next page, and
 * is cleared by the navigation after it has been shown. Client state only.
 */
export class MessageStore {
	message: PageMessage | null = null;

	/** True while the message waits for the page that should show it. */
	carried = false;

	private lastKey: string | null = null;

	constructor() {
		makeObservable(this, {
			message: observable,
			carried: observable,
			visible: computed,
			show: action,
			showNext: action,
			clear: action,
			pageChanged: action,
		});
	}

	/** The message to display now: none while it waits for its page. */
	get visible(): PageMessage | null {
		return this.carried ? null : this.message;
	}

	/** Shows a message on the current page. */
	show(message: PageMessage): void {
		this.message = message;
		this.carried = false;
	}

	/** Shows a message on the page the user is about to be sent to. */
	showNext(message: PageMessage): void {
		this.message = message;
		this.carried = true;
	}

	clear(): void {
		this.message = null;
		this.carried = false;
	}

	/**
	 * Called with the router location key each time a page appears. A carried
	 * message is now on its page; any other message has been seen and goes.
	 * Repeat calls with the same key (such as a development double render) are
	 * ignored.
	 */
	pageChanged(key: string): void {
		if (key === this.lastKey) return;
		this.lastKey = key;
		if (!this.message) return;
		if (this.carried) {
			this.carried = false;
			return;
		}
		this.message = null;
	}
}
