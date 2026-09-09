import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
	{ ignores: ["dist"] },
	{
		extends: [js.configs.recommended, ...tseslint.configs.recommended],
		files: ["**/*.{ts,tsx}"],
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
		},
		plugins: {
			"react-hooks": reactHooks,
			"react-refresh": reactRefresh,
		},
		rules: {
			...reactHooks.configs.recommended.rules,
			"react-refresh/only-export-components": [
				"warn",
				{ allowConstantExport: true },
			],
		},
	},
	{
		// shadcn/ui components are generated and colocate their variant helpers
		// with the component export, which the fast-refresh rule flags. This is
		// the intended shadcn pattern, so the rule is not meaningful here.
		files: ["src/shared/components/ui/**/*.{ts,tsx}"],
		rules: {
			"react-refresh/only-export-components": "off",
		},
	},
	{
		// Context providers intentionally colocate the Provider component with
		// its consumer hooks (useStore, useUIStore, etc.). Splitting them out
		// would fragment the context module for no real fast-refresh benefit.
		files: ["src/app/providers/**/*.{ts,tsx}"],
		rules: {
			"react-refresh/only-export-components": "off",
		},
	}
);
