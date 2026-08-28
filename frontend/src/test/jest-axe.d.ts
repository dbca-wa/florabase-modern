// Ambient types for jest-axe, which ships without its own declarations.
// Covers the small surface used in tests and teaches vitest's expect about the
// accessibility matcher.
declare module "jest-axe" {
	import type { AxeResults, RunOptions, Spec } from "axe-core";

	export interface JestAxeConfigureOptions extends RunOptions {
		globalOptions?: Spec;
	}

	export type JestAxe = (
		html: Element | string,
		options?: RunOptions
	) => Promise<AxeResults>;

	export const axe: JestAxe;
	export function configureAxe(options?: JestAxeConfigureOptions): JestAxe;

	export interface AssertionsResult {
		message(): string;
		pass: boolean;
	}

	export const toHaveNoViolations: {
		toHaveNoViolations(results?: Partial<AxeResults>): AssertionsResult;
	};
}

interface CustomAxeMatchers<R = unknown> {
	toHaveNoViolations(): R;
}

declare module "vitest" {
	// eslint-disable-next-line @typescript-eslint/no-empty-object-type
	interface Assertion<T = unknown> extends CustomAxeMatchers<T> {}
	// eslint-disable-next-line @typescript-eslint/no-empty-object-type
	interface AsymmetricMatchersContaining extends CustomAxeMatchers {}
}
