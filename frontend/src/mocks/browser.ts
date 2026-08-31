import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);

/**
 * Start the mock service worker. Called at startup only when mocking is enabled.
 *
 * Unhandled requests (the app's own document, assets, and dev-server traffic)
 * pass through quietly; only genuinely unexpected API calls are worth a warning.
 */
export const enableMocking = async (): Promise<void> => {
	await worker.start({
		onUnhandledRequest(request, print) {
			// Only warn for API calls that no handler matched; let everything else
			// (static assets, HMR, the SPA document) pass through silently.
			if (request.url.includes("/api/")) {
				print.warning();
			}
		},
	});
	console.info("[florabase] Mock API enabled (VITE_USE_MOCK)");
};
