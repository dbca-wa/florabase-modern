// app/storage.service.ts
import { STORAGE_CONFIG } from "@/app/config/storage.config";

interface StorageOptions {
	ttl?: number; // Time to live in milliseconds
	encrypt?: boolean;
}

interface StorageItem<T = unknown> {
	value: T;
	timestamp: number;
	ttl?: number;
	version: string;
}

class StorageService {
	private isExpired(item: StorageItem): boolean {
		if (!item.ttl) return false;
		return Date.now() - item.timestamp > item.ttl;
	}

	private getStorageKey(
		key: string,
		prefix: string = STORAGE_CONFIG.PREFIXES.LOCAL
	): string {
		return `${prefix}${key}`;
	}

	// Basic encrypt/decrypt (only if you need it)
	private encrypt(value: string): string {
		if (!STORAGE_CONFIG.SECURITY.ENCRYPT_SENSITIVE_DATA) return value;

		try {
			// Simple XOR encryption - upgrade to crypto-js or similar in production
			let encrypted = "";
			const key = STORAGE_CONFIG.SECURITY.ENCRYPTION_KEY;
			for (let i = 0; i < value.length; i++) {
				encrypted += String.fromCharCode(
					value.charCodeAt(i) ^ key.charCodeAt(i % key.length)
				);
			}
			return btoa(encrypted);
		} catch {
			return value;
		}
	}

	private decrypt(encryptedValue: string): string {
		if (!STORAGE_CONFIG.SECURITY.ENCRYPT_SENSITIVE_DATA)
			return encryptedValue;

		try {
			const key = STORAGE_CONFIG.SECURITY.ENCRYPTION_KEY;
			const decoded = atob(encryptedValue);
			let decrypted = "";
			for (let i = 0; i < decoded.length; i++) {
				decrypted += String.fromCharCode(
					decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length)
				);
			}
			return decrypted;
		} catch {
			return encryptedValue;
		}
	}

	// Local Storage
	setItem<T>(key: string, value: T, options: StorageOptions = {}): void {
		try {
			const storageKey = this.getStorageKey(key);

			const item: StorageItem<T> = {
				value,
				timestamp: Date.now(),
				ttl: options.ttl,
				version: STORAGE_CONFIG.VERSION,
			};

			let serialized = JSON.stringify(item);

			if (options.encrypt) {
				serialized = this.encrypt(serialized);
			}

			localStorage.setItem(storageKey, serialized);
		} catch (error) {
			console.error("Failed to store item:", error);
		}
	}

	getItem<T>(key: string): T | null {
		// No web storage in this context (e.g. server/test tick) - treat as empty.
		if (typeof localStorage === "undefined" || !localStorage?.getItem) {
			return null;
		}
		try {
			const storageKey = this.getStorageKey(key);
			const stored = localStorage.getItem(storageKey);
			if (!stored) return null;

			let item: StorageItem<T>;

			try {
				item = JSON.parse(stored);
			} catch {
				// Try decrypting first
				const decrypted = this.decrypt(stored);
				item = JSON.parse(decrypted);
			}

			// Check if expired
			if (this.isExpired(item)) {
				this.removeItem(key);
				return null;
			}

			return item.value;
		} catch (error) {
			console.error("Failed to retrieve item:", error);
			return null;
		}
	}

	removeItem(key: string): void {
		try {
			const storageKey = this.getStorageKey(key);
			localStorage.removeItem(storageKey);
		} catch (error) {
			console.error("Failed to remove item:", error);
		}
	}

	// Session Storage
	setSessionItem<T>(
		key: string,
		value: T,
		options: StorageOptions = {}
	): void {
		try {
			const storageKey = this.getStorageKey(
				key,
				STORAGE_CONFIG.PREFIXES.SESSION
			);

			const item: StorageItem<T> = {
				value,
				timestamp: Date.now(),
				ttl: options.ttl,
				version: STORAGE_CONFIG.VERSION,
			};

			sessionStorage.setItem(storageKey, JSON.stringify(item));
		} catch (error) {
			console.error("Failed to store session item:", error);
		}
	}

	getSessionItem<T>(key: string): T | null {
		try {
			const storageKey = this.getStorageKey(
				key,
				STORAGE_CONFIG.PREFIXES.SESSION
			);
			const stored = sessionStorage.getItem(storageKey);
			if (!stored) return null;

			const item: StorageItem<T> = JSON.parse(stored);

			if (this.isExpired(item)) {
				this.removeSessionItem(key);
				return null;
			}

			return item.value;
		} catch (error) {
			console.error("Failed to retrieve session item:", error);
			return null;
		}
	}

	removeSessionItem(key: string): void {
		try {
			const storageKey = this.getStorageKey(
				key,
				STORAGE_CONFIG.PREFIXES.SESSION
			);
			sessionStorage.removeItem(storageKey);
		} catch (error) {
			console.error("Failed to remove session item:", error);
		}
	}

	// Utility methods
	clear(): void {
		localStorage.clear();
		sessionStorage.clear();
	}

	// Auth token accessors.
	//
	// These back the shared apiClient's authentication seam. Florabase's real
	// authentication scheme is established later (it is expected to be
	// session/cookie based like the legacy app), so these accessors currently
	// operate on optional stored tokens and safely return null when none exist.
	// The apiClient therefore attaches no auth header until the auth layer wires
	// real credentials.
	getAccessToken(): string | null {
		return this.getItem<string>(STORAGE_CONFIG.KEYS.ACCESS_TOKEN);
	}

	getRefreshToken(): string | null {
		return this.getItem<string>(STORAGE_CONFIG.KEYS.REFRESH_TOKEN);
	}

	setTokens(accessToken: string, refreshToken: string): void {
		this.setItem(STORAGE_CONFIG.KEYS.ACCESS_TOKEN, accessToken);
		this.setItem(STORAGE_CONFIG.KEYS.REFRESH_TOKEN, refreshToken);
	}

	clearTokens(): void {
		this.removeItem(STORAGE_CONFIG.KEYS.ACCESS_TOKEN);
		this.removeItem(STORAGE_CONFIG.KEYS.REFRESH_TOKEN);
	}

	// Theme helpers (since you're starting with this)
	setTheme(theme: string): void {
		this.setItem(STORAGE_CONFIG.KEYS.THEME, theme, {
			ttl: STORAGE_CONFIG.TTL.THEME_SETTINGS,
		});
	}

	getTheme(): string | null {
		return this.getItem<string>(STORAGE_CONFIG.KEYS.THEME);
	}
}

export const storage = new StorageService();
