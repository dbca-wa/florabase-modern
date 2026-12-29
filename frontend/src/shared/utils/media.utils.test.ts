import { describe, expect, it } from "vitest";
import { MEDIA_BASE_URL, mediaUrl } from "./media.utils";

describe("mediaUrl", () => {
	it("defaults to the /media base", () => {
		expect(MEDIA_BASE_URL).toBe("/media");
		expect(mediaUrl("/science/timage/85ic1.jpg")).toBe(
			"/media/science/timage/85ic1.jpg"
		);
	});

	it("uses a custom base", () => {
		expect(
			mediaUrl(
				"/science/nuytsia/1011.pdf",
				"https://store.example.org/florabase"
			)
		).toBe("https://store.example.org/florabase/science/nuytsia/1011.pdf");
	});

	it("returns absolute URLs unchanged", () => {
		expect(mediaUrl("https://cdn.example.org/a.jpg")).toBe(
			"https://cdn.example.org/a.jpg"
		);
	});

	it("handles trailing and missing slashes", () => {
		expect(mediaUrl("science/a.jpg", "/media/")).toBe("/media/science/a.jpg");
		expect(mediaUrl("/science/a.jpg", "/media//")).toBe("/media/science/a.jpg");
	});
});
