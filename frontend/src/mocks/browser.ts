import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);

/**
 * Start the mock service worker. Called at startup only when mocking is enabled.
 * Unhandled requests pass through so real assets and any un-mocked endpoints
 * still load.
 */
export const enableMocking = async (): Promise<void> => {
	await worker.start({ onUnhandledRequest: "bypass" });
	console.info("[florabase] Mock API enabled (VITE_USE_MOCK)");
};
