import { describe, it, expect } from "vitest";
import {
	hasRole,
	hasAnyRole,
	isAdmin,
	isManager,
	isPotmEditor,
	canViewFullSpecimen,
} from "./roles.utils";
import type { AccountUser, Role } from "@/shared/types";

const make = (
	roles: Role[],
	sub?: AccountUser["subscription"]
): AccountUser => ({
	id: 1,
	username: "u",
	email: "u@example.com",
	first_name: null,
	last_name: null,
	roles,
	subscription: sub ?? null,
});

describe("role helpers", () => {
	it("hasRole / hasAnyRole", () => {
		const user = make(["user", "specimen_basic"]);
		expect(hasRole(user, "user")).toBe(true);
		expect(hasRole(user, "admin")).toBe(false);
		expect(hasAnyRole(user, ["admin", "specimen_basic"])).toBe(true);
		expect(hasRole(null, "user")).toBe(false);
	});

	it("isAdmin / isManager", () => {
		expect(isAdmin(make(["admin"]))).toBe(true);
		expect(isManager(make(["manager"]))).toBe(true);
		expect(isManager(make(["admin"]))).toBe(true);
		expect(isManager(make(["user"]))).toBe(false);
	});

	it("isPotmEditor includes managers and admins", () => {
		expect(isPotmEditor(make(["potm_editor"]))).toBe(true);
		expect(isPotmEditor(make(["admin"]))).toBe(true);
		expect(isPotmEditor(make(["potm_viewer"]))).toBe(false);
	});

	describe("canViewFullSpecimen", () => {
		it("managers/admins always qualify", () => {
			expect(canViewFullSpecimen(make(["manager"]))).toBe(true);
		});
		it("requires the specimen role otherwise", () => {
			expect(canViewFullSpecimen(make(["specimen_basic"]))).toBe(false);
			expect(canViewFullSpecimen(make(["specimen"]))).toBe(true);
		});
		it("respects an inactive subscription", () => {
			expect(
				canViewFullSpecimen(
					make(["specimen"], { is_active: false, expires_at: null })
				)
			).toBe(false);
			expect(
				canViewFullSpecimen(
					make(["specimen"], { is_active: true, expires_at: "2027-01-01" })
				)
			).toBe(true);
		});
		it("is false for anonymous", () => {
			expect(canViewFullSpecimen(null)).toBe(false);
		});
	});
});
