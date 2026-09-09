import {
	makeObservable,
	observable,
	action,
	computed,
	runInAction,
} from "mobx";

interface StoreState {
	loading: boolean;
	error: string | null;
	initialised: boolean;
}

export abstract class BaseStore<T extends StoreState = StoreState> {
	// Change from protected to public so MobX can observe it
	public state: T;

	constructor(initialState: T) {
		this.state = initialState;

		// Use makeObservable with proper this reference
		makeObservable(this, {
			// Observable state
			state: observable,

			// Actions
			setLoading: action,
			setError: action,
			clearError: action,
			setInitialised: action,

			// Computed values
			isLoading: computed,
			error: computed,
			isInitialised: computed,
			hasError: computed,
		});
	}

	// Make these public actions
	setLoading(isLoading: boolean) {
		runInAction(() => {
			this.state.loading = isLoading;
		});
	}

	setError(error: string | null) {
		runInAction(() => {
			this.state.error = error;
		});
	}

	clearError() {
		this.setError(null);
	}

	setInitialised(initialised: boolean) {
		runInAction(() => {
			this.state.initialised = initialised;
		});
	}

	// async action wrapper with retry logic
	protected async executeAsync<TResult>(
		operation: () => Promise<TResult>,
		_operationName: string,
		options: {
			retryAttempts?: number;
			retryDelay?: number;
			silent?: boolean;
		} = {}
	): Promise<{ success: boolean; data?: TResult; error?: string }> {
		const {
			retryAttempts = 0,
			retryDelay = 1000,
			silent = false,
		} = options;

		this.clearError();
		if (!silent) this.setLoading(true);

		let lastError: Error | null = null;

		for (let attempt = 0; attempt <= retryAttempts; attempt++) {
			try {
				const data = await operation();
				if (!silent) this.setLoading(false);

				return { success: true, data };
			} catch (error) {
				lastError =
					error instanceof Error ? error : new Error("Unknown error");

				if (attempt < retryAttempts) {
					await new Promise((resolve) =>
						setTimeout(resolve, retryDelay)
					);
				}
			}
		}

		const errorMessage = lastError?.message || "Unknown error occurred";
		this.setError(errorMessage);
		if (!silent) this.setLoading(false);

		return { success: false, error: errorMessage };
	}

	// Getters (computed values)
	get isLoading() {
		return this.state.loading;
	}

	get error() {
		return this.state.error;
	}

	get isInitialised() {
		return this.state.initialised;
	}

	get hasError() {
		return this.state.error !== null;
	}

	// Abstract methods that stores must implement
	abstract reset(): void;

	// Optional methods that stores can implement
	initialise?(): Promise<void>;
	dispose?(): Promise<void>;
}
