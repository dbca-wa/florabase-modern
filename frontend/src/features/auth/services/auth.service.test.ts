import { describe, it, expect } from "vitest";
import { authService } from "./auth.service";
import { setMockUser } from "@/mocks/handlers";

describe("authService", () => {
	it("logs in a known user", async () => {
		const user = await authService.login({
			username: "admin",
			password: "secret",
		});
		expect(user.username).toBe("admin");
		expect(user.roles).toContain("admin");
	});

	it("rejects invalid credentials", async () => {
		await expect(
			authService.login({ username: "nobody", password: "" })
		).rejects.toMatchObject({ status: 401 });
	});

	it("returns the current user when signed in", async () => {
		setMockUser("botanist");
		const user = await authService.getCurrentUser();
		expect(user?.username).toBe("botanist");
	});

	it("returns null-ish (401) when anonymous", async () => {
		setMockUser(null);
		await expect(authService.getCurrentUser()).rejects.toMatchObject({
			status: 401,
		});
		setMockUser("botanist");
	});
});
