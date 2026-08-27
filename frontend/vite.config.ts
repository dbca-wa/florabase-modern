import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
	build: {
		minify: true,
		sourcemap: true,
	},
	server: {
		host: "0.0.0.0",
		port: 3000,
	},
	plugins: [react(), tailwindcss()],
	preview: {
		host: true,
		port: 3000,
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
	test: {
		globals: true,
		environment: "jsdom",
		setupFiles: "./src/test/setup.ts",
		passWithNoTests: true,
		css: true,
	},
});
