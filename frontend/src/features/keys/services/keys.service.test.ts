import { describe, it, expect } from "vitest";
import { keysService } from "./keys.service";
import { profileKeyUrl, wageneraFamilyUrl } from "../utils/key-links";

describe("keysService", () => {
	it("lists the curated keys and the WAGenera families", async () => {
		const { keys, wagenera_families } = await keysService.list();
		expect(keys.length).toBeGreaterThan(0);
		expect(keys[0]).toHaveProperty("title");
		expect(keys[0].start_links.length).toBeGreaterThan(0);
		expect(wagenera_families.length).toBeGreaterThan(0);
	});

	it("returns the keys attached to a name", async () => {
		const { name, keys } = await keysService.byName(22893);
		expect(name.id).toBe(22893);
		expect(keys[0].project_code).toBe("wagenera");
	});

	it("returns the WA genera key shape", async () => {
		const key = await keysService.getWaGenera();
		expect(key).toHaveProperty("title");
		expect(Array.isArray(key.leads)).toBe(true);
	});
});

describe("key links", () => {
	it("opens WAGenera keys per family and other keys by file name", () => {
		expect(wageneraFamilyUrl(22893)).toBe("/keys/wagenera/ink/22893.ink");
		expect(
			profileKeyUrl({
				id: 1,
				name_id: 5,
				project_code: "Lucid",
				title: "A key",
				filename: "key.html",
			})
		).toBe("/science/key/lucid/key.html");
	});
});
