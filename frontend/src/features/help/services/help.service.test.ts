import { describe, it, expect } from "vitest";
import { helpService } from "./help.service";

// Exercises the help feedback service against the shared MSW handlers wired in
// the test setup, proving each method matches the backend contract shape.
describe("helpService", () => {
	it("submits a name correction and returns the acknowledgement", async () => {
		const response = await helpService.submitFixName({
			realName: "Jane Botanist",
			email: "jane@example.com",
			action: "correct",
			reason: "The author citation is wrong.",
		});

		expect(response).toEqual({ detail: "Feedback received" });
	});

	it("submits a contact message and returns the acknowledgement", async () => {
		const response = await helpService.submitContact({
			realName: "Jane Botanist",
			email: "jane@example.com",
			message: "Great resource, thank you.",
		});

		expect(response).toEqual({ detail: "Message sent" });
	});
});
