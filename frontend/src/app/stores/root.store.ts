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

		try {
			// Initialise the auth store first (resolves the current user).
			await this.authStore.initialise();

			// Initialise critical (blocking) stores.
			const criticalStores = [this.uiStore.initialise?.()];
			await Promise.all(criticalStores.filter(Boolean));

			// Initialise remaining stores in the background.
			this.initialiseNonCriticalStores();

			this.isInitialised = true;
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
			// Additional non-blocking stores are initialised here as needed.
		} catch (error) {
			console.error(
				"[RootStore] Non-critical store initialisation encountered errors",
				error
			);
			// Don't throw - app should continue working
		}
	}

	async handleUnauthorised(): Promise<void> {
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
			// Re-check auth status when the tab becomes visible again.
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
}
