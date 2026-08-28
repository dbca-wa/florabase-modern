import { describe, it, expect } from "vitest";
import { specimensService } from "./specimens.service";

// Exercised against the shared MSW handlers wired in test setup.
describe("specimensService", () => {
	it("returns a paged list from search", async () => {
		const page = await specimensService.search({});
		expect(page.count).toBeGreaterThan(0);
		expect(Array.isArray(page.results)).toBe(true);
	});

	it("filters search by name_id", async () => {
		const page = await specimensService.search({ name_id: 1 });
		expect(page.count).toBeGreaterThan(0);
		expect(page.results.every((s) => s.name_id === 1)).toBe(true);
	});

	it("matches a free-text term against collector and locality", async () => {
		const page = await specimensService.search({ search: "York" });
		expect(page.count).toBe(1);
		expect(page.results[0].locality).toContain("York");
	});

	it("fetches a single specimen by id", async () => {
		const specimen = await specimensService.getById(101);
		expect(specimen.id).toBe(101);
		expect(specimen.sensitivity).toBe("public");
	});

	it("exposes restricted coordinate sensitivity", async () => {
		const specimen = await specimensService.getById(102);
		expect(specimen.sensitivity).toBe("restricted");
	});

	it("rejects an unknown id with a 404", async () => {
		await expect(specimensService.getById(9999)).rejects.toMatchObject({
			status: 404,
		});
	});
});
