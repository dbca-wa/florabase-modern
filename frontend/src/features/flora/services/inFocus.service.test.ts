import { describe, it, expect } from "vitest";
import { inFocusService } from "./inFocus.service";
import { inFocusPosts } from "@/mocks/fixtures/in-focus";

// Exercised against the shared MSW handlers wired in test setup.
describe("inFocusService", () => {
	it("returns a paged list of feature posts", async () => {
		const page = await inFocusService.list();
		expect(page.count).toBe(inFocusPosts.length);
		expect(page.results.length).toBe(inFocusPosts.length);
	});

	it("fetches a single post by id", async () => {
		const target = inFocusPosts[0];
		const post = await inFocusService.getById(target.id);
		expect(post.id).toBe(target.id);
		expect(post.title).toBe(target.title);
	});

	it("rejects an unknown id with a 404", async () => {
		await expect(inFocusService.getById("unknown")).rejects.toMatchObject({
			status: 404,
		});
	});
});
