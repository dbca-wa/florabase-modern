import { describe, expect, it } from "vitest";
import { mapsService } from "./maps.service";

describe("mapsService", () => {
	it("returns IBRA outlines with area codes and names", async () => {
		const regions = await mapsService.getRegions("IBRA");
		expect(regions.type).toBe("FeatureCollection");
		expect(regions.features.length).toBeGreaterThan(0);
		for (const feature of regions.features) {
			expect(feature.properties.layer).toBe("IBRA");
			expect(feature.properties.code).toBeTruthy();
			expect(feature.properties.name).toBeTruthy();
		}
	});

	it("returns IMCRA outlines", async () => {
		const regions = await mapsService.getRegions("IMCRA");
		expect(regions.features.length).toBeGreaterThan(0);
	});

	it("rejects an unknown layer with a 404", async () => {
		await expect(mapsService.getRegions("XYZ" as never)).rejects.toMatchObject({
			status: 404,
		});
	});
});
