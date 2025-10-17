import { BaseStore } from "@/app/stores/base.store";
import { IUser } from "@/shared/types/user.types";
import { ServiceResult } from "@/shared/types/api.types";
import { runInAction } from "mobx";

export interface LoginCredentials {
	username: string;
	password: string;
}

interface AuthStoreState {
	user: IUser | null;
	loading: boolean;
	error: string | null;
	initialised: boolean;
}

export class AuthStore extends BaseStore<AuthStoreState> {
	private navigate?: (
		path: string,
		options?: Record<string, unknown>
	) => void;
	private initialisationPromise: Promise<void> | null = null;

	constructor() {
		super({
			user: null,
			loading: false,
			error: null,
			initialised: false,
		});
	}

	get isInitialised(): boolean {
		return this.state.initialised;
	}

	setNavigate(
		navigate: (path: string, options?: Record<string, unknown>) => void
	): void {
		this.navigate = navigate;
		console.log("[AuthStore] Navigation handler set");
	}

	get isAuthenticated(): boolean {
		return !!this.state.user;
	}

	get isAdmin(): boolean {
		return this.state.user?.is_superuser || false;
	}

	get user(): IUser | null {
		return this.state.user;
	}

	get lastError(): string | null {
		return this.state.error;
	}

	async initialise(): Promise<void> {
		if (this.initialisationPromise) {
			return this.initialisationPromise;
		}

		this.initialisationPromise = this._initialise();
		return this.initialisationPromise;
	}

	private async _initialise(): Promise<void> {
		console.log("[AuthStore] Initialising...");

		try {
			runInAction(() => {
				this.state.loading = true;
				this.state.error = null;
			});

			// Simulate API call delay
			await new Promise((resolve) => setTimeout(resolve, 500));

			// Check if user was previously logged in (from localStorage or similar)
			const savedUser = this.getSavedUser();

			runInAction(() => {
				if (savedUser) {
					this.state.user = savedUser;
					console.log(
						"[AuthStore] Found saved user:",
						savedUser.username
					);
				} else {
					this.state.user = null;
					console.log("[AuthStore] No saved user found");
				}

				this.state.loading = false;
				this.state.initialised = true;
			});

			console.log("[AuthStore] Initialisation complete");
		} catch (error) {
			runInAction(() => {
				this.state.user = null;
				this.state.error =
					error instanceof Error
						? error.message
						: "Initialisation failed";
				this.state.loading = false;
				this.state.initialised = true;
			});

			console.error("[AuthStore] Initialisation failed:", error);
		}
	}

	async login(credentials: LoginCredentials): Promise<ServiceResult<void>> {
		console.log("[AuthStore] Login attempt:", credentials.username);

		const result = await this.executeAsync(async () => {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Dummy validation - accept any non-empty username/password
			if (!credentials.username || !credentials.password) {
				throw new Error("Username and password are required");
			}

			// Create dummy user
			const dummyUser: IUser = {
				id: "dummy-user-123",
				username: credentials.username,
				email: `${credentials.username}@example.com`,
				first_name: "Test",
				last_name: "User",
				is_superuser: credentials.username === "admin", // Make "admin" user an admin
				is_staff: credentials.username === "admin",
				is_active: true,
				created_at: new Date().toISOString(),
			};

			runInAction(() => {
				this.state.user = dummyUser;
				this.state.error = null;
			});

			// Save user for persistence
			this.saveUser(dummyUser);

			console.log(
				"[AuthStore] Login successful:",
				dummyUser.username,
				"Admin:",
				dummyUser.is_superuser
			);

			// Navigate to dashboard after successful login
			if (this.navigate) {
				this.navigate("/dashboard", { replace: true });
			}

			return dummyUser;
		}, "login");

		if (!result.success) {
			console.error("[AuthStore] Login failed:", result.error);
			return {
				data: undefined,
				success: false,
				error: result.error,
			};
		}

		return {
			data: undefined,
			success: true,
		};
	}

	async logout(): Promise<ServiceResult<void>> {
		const userId = this.state.user?.id || "unknown";
		console.log("[AuthStore] Logout attempt for user:", userId);

		await this.executeAsync(async () => {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 300));

			runInAction(() => {
				this.state.user = null;
				this.state.error = null;
			});

			// Clear saved user
			this.clearSavedUser();

			console.log("[AuthStore] Logout successful");

			// Navigate to login after logout
			if (this.navigate) {
				this.navigate("/auth/login", { replace: true });
			}
		}, "logout");

		return {
			data: undefined,
			success: true,
		};
	}

	async refreshUser(): Promise<ServiceResult<IUser>> {
		if (!this.isAuthenticated) {
			const error = "Cannot refresh user - not authenticated";
			console.warn("[AuthStore]", error);
			return {
				data: {} as IUser,
				success: false,
				error,
			};
		}

		const userId = this.state.user?.id || "unknown";
		console.log("[AuthStore] Refreshing user:", userId);

		const result = await this.executeAsync(
			async () => {
				// Simulate API call
				await new Promise((resolve) => setTimeout(resolve, 500));

				if (!this.state.user) {
					throw new Error("User not found");
				}

				// In a real app, this would fetch fresh user data
				const refreshedUser = { ...this.state.user };

				runInAction(() => {
					this.state.user = refreshedUser;
					this.state.error = null;
				});

				// Update saved user
				this.saveUser(refreshedUser);

				console.log("[AuthStore] User refreshed successfully");
				return refreshedUser;
			},
			"refresh_user",
			{ silent: true }
		);

		if (!result.success) {
			console.error("[AuthStore] User refresh failed:", result.error);
			return {
				data: {} as IUser,
				success: false,
				error: result.error,
			};
		}

		return {
			data: result.data!,
			success: true,
		};
	}

	// Helper methods for dummy persistence
	private saveUser(user: IUser): void {
		try {
			localStorage.setItem("florabase_dummy_user", JSON.stringify(user));
		} catch (error) {
			console.warn(
				"[AuthStore] Could not save user to localStorage:",
				error
			);
		}
	}

	private getSavedUser(): IUser | null {
		try {
			const saved = localStorage.getItem("florabase_dummy_user");
			return saved ? JSON.parse(saved) : null;
		} catch (error) {
			console.warn(
				"[AuthStore] Could not load user from localStorage:",
				error
			);
			return null;
		}
	}

	private clearSavedUser(): void {
		try {
			localStorage.removeItem("florabase_dummy_user");
		} catch (error) {
			console.warn("[AuthStore] Could not clear saved user:", error);
		}
	}

	// Development helpers
	toggleAuthentication(): void {
		console.log("[AuthStore] Toggling authentication");

		if (this.isAuthenticated) {
			this.logout();
		} else {
			// Quick login with dummy user
			runInAction(() => {
				const dummyUser: IUser = {
					id: "quick-dummy-123",
					username: "testuser",
					email: "testuser@example.com",
					first_name: "Test",
					last_name: "User",
					is_superuser: false,
					is_staff: false,
					is_active: true,
					created_at: new Date().toISOString(),
				};

				this.state.user = dummyUser;
				this.saveUser(dummyUser);
			});

			console.log("[AuthStore] Quick login successful");
		}
	}

	loginAsAdmin(): void {
		console.log("[AuthStore] Quick admin login");

		runInAction(() => {
			const adminUser: IUser = {
				id: "admin-dummy-123",
				username: "admin",
				email: "admin@example.com",
				first_name: "Admin",
				last_name: "User",
				is_superuser: true,
				is_staff: true,
				is_active: true,
				created_at: new Date().toISOString(),
			};

			this.state.user = adminUser;
			this.saveUser(adminUser);
		});

		console.log("[AuthStore] Admin login successful");
	}

	setUser(user: IUser | null): void {
		const previousUserId = this.state.user?.id;
		const newUserId = user?.id;

		runInAction(() => {
			this.state.user = user;
		});

		if (user) {
			this.saveUser(user);
		} else {
			this.clearSavedUser();
		}

		console.log("[AuthStore] User manually set:", {
			previousUserId,
			newUserId,
			action: user ? "user_set" : "user_cleared",
		});
	}

	clearError(): void {
		runInAction(() => {
			this.state.error = null;
		});
		console.log("[AuthStore] Error cleared");
	}

	reset(): void {
		const userId = this.state.user?.id;

		runInAction(() => {
			this.state.user = null;
			this.state.loading = false;
			this.state.error = null;
			this.state.initialised = false;
		});

		this.initialisationPromise = null;
		this.clearSavedUser();

		console.log("[AuthStore] Store reset. Previous user:", userId);
	}

	async dispose(): Promise<void> {
		const userId = this.state.user?.id;
		this.reset();
		console.log("[AuthStore] Store disposed. Previous user:", userId);
	}

	public forceRefresh(): Promise<ServiceResult<IUser>> {
		console.log("[AuthStore] Force refresh requested");
		return this.refreshUser();
	}
}
