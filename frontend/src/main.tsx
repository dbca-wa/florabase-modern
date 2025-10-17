import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./app/router";
import { RootProvider } from "./app/providers/root.provider";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<RootProvider>
			<RouterProvider router={router} />
		</RootProvider>
	</StrictMode>
);
