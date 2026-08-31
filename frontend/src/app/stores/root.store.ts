import { makeObservable, observable } from "mobx";
import { apiClient } from "@/shared/services/api";
import { UIStore } from "./ui.store";
import { AuthStore } from "./auth.store";

export interface RootStoreType {
	uiStore: UIStore;
	authStore: AuthStore;
}

export class RootStore implements RootStoreType {
	uiStore: UIStore;
	authStore: AuthStore;

	// System state
	isInitialised = false;
	isShuttingDown = false;

	private initialisationPromise: Promise<void> | null = null;

	private navigate?: (
		path: string,
		options?: Record<string, unknown>
	) => void;

	constructor() {
		this.uiStore = new UIStore();
		this.authStore = new AuthStore();

		// Route API 401s through the auth store (clear user + redirect to sign-in).
		apiClient.setUnauthorizedHandler(() => {
			this.authStore.handleUnauthorised();
		});

		makeObservable(this, {
			isInitialised: observable,
		});
	}

	async initialise(): Promise<void> {
		if (this.initialisationPromise) {
			return this.initialisationPromise;
		}

		this.initialisationPromise = this._initialise();
		return this.initialisationPromise;
	}

	private async _initialise(): Promise<void> {
		if (this.isInitialised) {
			return;
		}

		console.log("[RootStore] Initialising application stores...");

		try {
			// Initialise auth store FIRST
			await this.authStore.initialise();

			console.log("[RootStore] Auth store initialised", {
				isAuthenticated: this.authStore.isAuthenticated,
				userId: this.authStore.user?.id,
			});

			// Init critical stores (blocking stores)
			const criticalStores = [this.uiStore.initialise?.()];

			await Promise.all(criticalStores.filter(Boolean));

			// Init other stores that are dependent after
			this.initialiseNonCriticalStores();

			this.isInitialised = true;

			console.log(
				"[RootStore] Application stores initialised successfully"
			);
		} catch (error: unknown) {
			console.error(
				"[RootStore] Failed to initialise critical stores",
				error
			);
			throw error;
		}
	}

	// Initialise non-critical stores in background
	private async initialiseNonCriticalStores(): Promise<void> {
		try {
			console.log(
				"[RootStore] Initialising non-critical stores in background"
			);
			// Add other stores here as needed
		} catch (error) {
			console.error(
				"[RootStore] Non-critical store initialisation encountered errors",
				error
			);
			// Don't throw - app should continue working
		}
	}

	async handleUnauthorised(): Promise<void> {
		console.log("[RootStore] Handling unauthorised access");

		try {
			await this.authStore.logout();
		} catch (error) {
			console.error(
				"[RootStore] Error during unauthorised handling",
				error
			);
		}
	}

	private handleVisibilityChange = () => {
		if (typeof document === "undefined") return;

		if (
			document.visibilityState === "visible" &&
			this.authStore.isAuthenticated
		) {
			console.log(
				"[RootStore] Page became visible, checking auth status"
			);
			// refresh auth status here if needed
			this.authStore.refreshUser();
		}
	};

	private handleBeforeUnload = () => {
		this.dispose();
	};

	setNavigate(
		navigate: (path: string, options?: Record<string, unknown>) => void
	): void {
		this.navigate = navigate;
		this.authStore.setNavigate(navigate);
		console.log("[RootStore] Navigation handler set for all stores");
	}

	// Health check with enhanced logging
	getHealthStatus() {
		const status = {
			initialised: this.isInitialised,
			stores: {
				auth: this.authStore.isInitialised,
				ui: this.uiStore.isInitialised,
			},
			errors: {
				auth: this.authStore.error,
				ui: this.uiStore.error,
			},
			authentication: {
				isAuthenticated: this.authStore.isAuthenticated,
				isAdmin: this.authStore.isAdmin,
				userId: this.authStore.user?.id,
			},
		};

		console.log("[RootStore] Health check performed", status);
		return status;
	}

	// Development helpers
	// Add these methods to window in development for easy testing
	getDevHelpers() {
		if (process.env.NODE_ENV !== "development") {
			return {};
		}

		return {
			logout: () => this.authStore.logout(),
			getHealthStatus: () => this.getHealthStatus(),
			stores: {
				auth: this.authStore,
				ui: this.uiStore,
			},
		};
	}

	async dispose() {
		if (this.isShuttingDown) return;

		this.isShuttingDown = true;
		console.log("[RootStore] Shutting down application stores...");

		try {
			// Cleanup event listeners
			if (typeof document !== "undefined") {
				document.removeEventListener(
					"visibilitychange",
					this.handleVisibilityChange
				);
			}

			if (typeof window !== "undefined") {
				window.removeEventListener(
					"beforeunload",
					this.handleBeforeUnload
				);
			}

			// Graceful shutdown of stores
			await Promise.all([
				this.authStore.dispose?.(),
				this.uiStore.dispose?.(),
			]);

			this.isInitialised = false;
			this.initialisationPromise = null;

			console.log("[RootStore] Application stores shutdown complete");
		} catch (error) {
			console.error(
				"[RootStore] Error during application shutdown",
				error
			);
		}
	}
}

export const rootStore = new RootStore();

// In development, expose helpers on window for easy manual testing.
if (process.env.NODE_ENV === "development") {
	(
		window as unknown as { florabaseDevHelpers?: unknown }
	).florabaseDevHelpers = rootStore.getDevHelpers();
	console.log(
		"[RootStore] Development helpers available at window.florabaseDevHelpers"
	);
}
