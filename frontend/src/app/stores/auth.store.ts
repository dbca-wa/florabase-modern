import { runInAction } from "mobx";
import { BaseStore } from "@/app/stores/base.store";
import { authService } from "@/features/auth";
import type { AccountUser, Role } from "@/shared/types";
import type { ServiceResult } from "@/shared/types/api.types";
import {
	isAdmin,
	isManager,
	hasRole,
	hasAnyRole,
	canViewFullSpecimen,
	canSearchSpecimens,
} from "@/shared/utils";

export interface LoginCredentials {
	username: string;
	password: string;
}

interface AuthStoreState {
	user: AccountUser | null;
	loading: boolean;
	error: string | null;
	initialised: boolean;
}

/**
 * Holds the authenticated account and drives access decisions.
 *
 * Authentication is session/cookie based: the server sets the session on login
 * and the client sends it (with credentials) on every request. The store holds
 * only the resolved user; it does not persist credentials itself.
 */
export class AuthStore extends BaseStore<AuthStoreState> {
	private navigate?: (path: string, options?: Record<string, unknown>) => void;
	private initialisationPromise: Promise<void> | null = null;

	constructor() {
		super({ user: null, loading: false, error: null, initialised: false });
	}

	get isInitialised(): boolean {
		return this.state.initialised;
	}

	get isAuthenticated(): boolean {
		return !!this.state.user;
	}

	get user(): AccountUser | null {
		return this.state.user;
	}

	get roles(): Role[] {
		return this.state.user?.roles ?? [];
	}

	get isAdmin(): boolean {
		return isAdmin(this.state.user);
	}

	get isManager(): boolean {
		return isManager(this.state.user);
	}

	get canViewFullSpecimen(): boolean {
		return canViewFullSpecimen(this.state.user);
	}
	get canSearchSpecimens(): boolean {
		return canSearchSpecimens(this.state.user);
	}

	get lastError(): string | null {
		return this.state.error;
	}

	hasRole(role: Role): boolean {
		return hasRole(this.state.user, role);
	}

	hasAnyRole(roles: Role[]): boolean {
		return hasAnyRole(this.state.user, roles);
	}

	setNavigate(
		navigate: (path: string, options?: Record<string, unknown>) => void
	): void {
		this.navigate = navigate;
	}

	async initialise(): Promise<void> {
		if (this.initialisationPromise) return this.initialisationPromise;
		this.initialisationPromise = this._initialise();
		return this.initialisationPromise;
	}

	private async _initialise(): Promise<void> {
		runInAction(() => {
			this.state.loading = true;
			this.state.error = null;
		});

		// Resolve the current user from the session. A 401 simply means anonymous.
		try {
			const user = await authService.getCurrentUser();
			runInAction(() => {
				this.state.user = user;
			});
		} catch {
			runInAction(() => {
				this.state.user = null;
			});
		} finally {
			runInAction(() => {
				this.state.loading = false;
				this.state.initialised = true;
			});
		}
	}

	async login(credentials: LoginCredentials): Promise<ServiceResult<void>> {
		const result = await this.executeAsync(async () => {
			const user = await authService.login(credentials);
			runInAction(() => {
				this.state.user = user;
				this.state.error = null;
			});
			return user;
		}, "login");

		if (!result.success) {
			return { data: undefined, success: false, error: result.error };
		}
		return { data: undefined, success: true };
	}

	/** Ends the session and clears the user, without changing the page. */
	async endSession(): Promise<void> {
		await this.executeAsync(async () => {
			try {
				await authService.logout();
			} finally {
				// Clear locally even if the network call fails.
				runInAction(() => {
					this.state.user = null;
				});
			}
		}, "logout");
	}

	async logout(): Promise<ServiceResult<void>> {
		await this.endSession();

		if (this.navigate) {
			this.navigate("/auth/login", { replace: true });
		}
		return { data: undefined, success: true };
	}

	/** Called by the apiClient unauthorised handler: drop the user and redirect. */
	handleUnauthorised(): void {
		runInAction(() => {
			this.state.user = null;
		});
		if (this.navigate) {
			this.navigate("/auth/login", { replace: true });
		}
	}

	async refreshUser(): Promise<ServiceResult<AccountUser | null>> {
		const result = await this.executeAsync(
			async () => {
				const user = await authService.getCurrentUser();
				runInAction(() => {
					this.state.user = user;
				});
				return user;
			},
			"refresh_user",
			{ silent: true }
		);
		return {
			data: result.data ?? null,
			success: result.success,
			error: result.error,
		};
	}

	reset(): void {
		runInAction(() => {
			this.state.user = null;
			this.state.loading = false;
			this.state.error = null;
			this.state.initialised = false;
		});
		this.initialisationPromise = null;
	}

	async dispose(): Promise<void> {
		this.reset();
	}
}
