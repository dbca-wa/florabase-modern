// This top-level import keeps the file a module so the `declare module "vitest"`
// block below augments the vitest module rather than redefining it (which would
// wipe describe/it/expect). @types/jest-axe supplies the jest-axe declarations;
// here we only teach vitest's expect about the accessibility matcher.
import "vitest";
import type { AxeResults } from "axe-core";

declare module "vitest" {
	interface Assertion<T = unknown> {
		toHaveNoViolations(results?: Partial<AxeResults>): T;
	}
	interface AsymmetricMatchersContaining {
		toHaveNoViolations(results?: Partial<AxeResults>): void;
	}
}
