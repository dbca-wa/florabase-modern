import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { setMockUser } from "@/mocks/handlers";
import { specimenRecords } from "@/mocks/fixtures/specimens";
import { specimensService } from "./specimens.service";
// Exercised against the shared MSW handlers wired in test setup.
describe("specimensService", () => {
	beforeEach(() => setMockUser("marlowe.ida"));
	afterEach(() => setMockUser(null));
	it("returns a paged list from search", async () => {
		const page = await specimensService.search({});
		expect(page.count).toBe(specimenRecords.length);
		expect(Array.isArray(page.results)).toBe(true);
	});
	it("filters search by name_id", async () => {
		const target = specimenRecords[0].name_id as number;
		const page = await specimensService.search({ name_id: target });
		expect(page.count).toBeGreaterThan(0);
		expect(page.results.every((s) => s.name_id === target)).toBe(true);
	});
	it("fetches a single specimen by id", async () => {
		const target = specimenRecords[0];
		const specimen = await specimensService.getById(target.id);
		expect(specimen.id).toBe(target.id);
	});
	it("rejects an unknown id with a 404", async () => {
		await expect(specimensService.getById(1)).rejects.toMatchObject({
			status: 404,
		});
	});
});
