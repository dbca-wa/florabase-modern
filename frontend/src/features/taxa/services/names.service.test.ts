import { describe, it, expect } from "vitest";
import { namesService } from "./names.service";
// Exercised against the shared MSW handlers wired in test setup.
describe("namesService", () => {
	it("returns a paged list from search", async () => {
		const page = await namesService.search({});
		expect(page.count).toBeGreaterThan(0);
		expect(Array.isArray(page.results)).toBe(true);
		expect(page.results.length).toBeLessThanOrEqual(page.page_size);
	});
	it("filters search by family", async () => {
		const page = await namesService.search({ family: "Zamiaceae" });
		expect(page.count).toBeGreaterThan(0);
		expect(page.results.every((name) => name.family === "Zamiaceae")).toBe(
			true
		);
	});
	it("matches a free-text term", async () => {
		const page = await namesService.search({ search: "Xanthorrhoea" });
		expect(page.count).toBe(9);
		expect(page.results[0].genus).toBe("Xanthorrhoea");
	});
	it("returns only current names from getCurrent", async () => {
		const page = await namesService.getCurrent();
		expect(page.count).toBeGreaterThan(0);
		expect(page.results.every((name) => name.is_current)).toBe(true);
	});
	it("fetches a single name by id", async () => {
		const name = await namesService.getById(85);
		expect(name.id).toBe(85);
		expect(name.genus).toBe("Macrozamia");
	});
	it("fetches an aggregated profile", async () => {
		const profile = await namesService.getProfile(85);
		expect(profile.name.id).toBe(85);
		expect(profile.breadcrumbs.map((n) => n.name1)).toEqual([
			"Plantae",
			"Cycadophyta",
			"Cycadopsida",
			"Cycadales",
			"Zamiaceae",
			"Macrozamia",
		]);
		expect(Array.isArray(profile.photos)).toBe(true);
		expect(Array.isArray(profile.cross_references)).toBe(true);
	});
	it("fetches families by letter and a family's genera", async () => {
		const families = await namesService.getFamilies("z");
		expect(families.map((f) => f.name1)).toEqual(["Zamiaceae"]);
		const { name, children } = await namesService.getChildren(22735);
		expect(name.id).toBe(22735);
		expect(children.every((c) => c.parent_id === 22735)).toBe(true);
	});
	it("fetches photos and map data for a name", async () => {
		const { photos } = await namesService.getPhotos(85);
		expect(photos.length).toBeGreaterThan(0);
		const features = await namesService.getMapFeatures(85);
		expect(features.type).toBe("FeatureCollection");
		expect(features.features.length).toBeGreaterThan(0);
		const points = await namesService.getMapPoints(22735);
		expect(points.every((p) => p.count > 0)).toBe(true);
	});
	it("rejects an unknown id with a 404", async () => {
		await expect(namesService.getById(9999999)).rejects.toMatchObject({
			status: 404,
		});
	});
});
