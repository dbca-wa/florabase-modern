import { describe, it, expect } from "vitest";
import { keysService } from "./keys.service";

describe("keysService", () => {
	it("lists available keys", async () => {
		const keys = await keysService.list();
		expect(keys.length).toBeGreaterThan(0);
		expect(keys[0]).toHaveProperty("title");
		expect(keys[0]).toHaveProperty("taxon");
	});

	it("returns the WA genera key shape", async () => {
		const key = await keysService.getWaGenera();
		expect(key).toHaveProperty("title");
		expect(Array.isArray(key.leads)).toBe(true);
	});
});
