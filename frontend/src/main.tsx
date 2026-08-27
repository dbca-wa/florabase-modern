import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./app/router";
import { RootProvider } from "./app/providers/root.provider";

const render = () => {
	createRoot(document.getElementById("root")!).render(
		<StrictMode>
			<RootProvider>
				<RouterProvider router={router} />
			</RootProvider>
		</StrictMode>
	);
};

const bootstrap = async () => {
	// The mock worker is only imported when explicitly enabled, so it is left out
	// of the production bundle by default.
	if (import.meta.env.VITE_USE_MOCK === "true") {
		const { enableMocking } = await import("./mocks/browser");
		await enableMocking();
	}
	render();
};

void bootstrap();
