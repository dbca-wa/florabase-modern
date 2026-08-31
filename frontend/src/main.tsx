import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import type { router as Router } from "./app/router";
import { RootProvider } from "./app/providers/root.provider";

const render = (router: typeof Router) => {
	createRoot(document.getElementById("root")!).render(
		<StrictMode>
			<RootProvider>
				<RouterProvider router={router} />
			</RootProvider>
		</StrictMode>
	);
};

const bootstrap = async () => {
	// Start the mock worker (when enabled) before importing the router, so no
	// route loader or store initialisation fires a request before the worker is
	// listening. The dynamic import also keeps the mock out of the production
	// bundle when the toggle is off.
	if (import.meta.env.VITE_USE_MOCK === "true") {
		const { enableMocking } = await import("./mocks/browser");
		await enableMocking();
	}

	const { router } = await import("./app/router");
	render(router);
};

void bootstrap();
