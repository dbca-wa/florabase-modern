import { describe, expect, it } from "vitest";
import { MessageStore, type PageMessage } from "./message.store";

const MESSAGE: PageMessage = { level: "info", text: "Saved" };

describe("MessageStore", () => {
	it("shows a message straight away and clears it on the next page", () => {
		const store = new MessageStore();
		store.pageChanged("a");
		store.show(MESSAGE);
		expect(store.visible).toEqual(MESSAGE);
		store.pageChanged("b");
		expect(store.visible).toBeNull();
	});

	it("holds a carried message back until the next page appears", () => {
		const store = new MessageStore();
		store.pageChanged("a");
		store.showNext(MESSAGE);
		expect(store.visible).toBeNull();
		store.pageChanged("b");
		expect(store.visible).toEqual(MESSAGE);
		store.pageChanged("c");
		expect(store.visible).toBeNull();
	});

	it("ignores a repeated page key such as a development double render", () => {
		const store = new MessageStore();
		store.pageChanged("a");
		store.showNext(MESSAGE);
		store.pageChanged("b");
		store.pageChanged("b");
		expect(store.visible).toEqual(MESSAGE);
	});

	it("replaces an earlier message and can be cleared", () => {
		const store = new MessageStore();
		store.show(MESSAGE);
		store.show({ level: "danger", text: "Failed" });
		expect(store.visible?.text).toBe("Failed");
		store.clear();
		expect(store.visible).toBeNull();
	});
});
