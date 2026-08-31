import axios, {
	type AxiosInstance,
	type AxiosRequestConfig,
	AxiosError,
} from "axios";
import { logger } from "@/shared/services/logger.service";
import { storage } from "@/shared/services/storage.service";
import { API_CONFIG } from "./config";
import {
	type DjangoErrorResponse,
	isDjangoFieldErrors,
	isDjangoDetailError,
	isDjangoNonFieldErrors,
} from "@/shared/types/api.types";

export interface ApiError {
	message: string;
	status: number;
	fieldErrors?: Record<string, string[]> | undefined;
}

/**
 * Shared HTTP client for all internal API calls.
 *
 * Every feature service calls the app through this client so that base URL,
 * credentials, error mapping, and unauthorised handling are consistent. The
 * client is auth-scheme-agnostic: it attaches a bearer token only when one is
 * present in storage, and always sends credentials so cookie/session auth works
 * too. Real authentication is wired by the auth layer; until then no token
 * exists and the client behaves as an anonymous, credentialed client.
 */
export class ApiClientService {
	private client: AxiosInstance;
	private onUnauthorized: (() => void) | null = null;

	constructor() {
		this.client = axios.create({
			baseURL: API_CONFIG.BASE_URL,
			timeout: API_CONFIG.TIMEOUT,
			headers: { "Content-Type": "application/json" },
			withCredentials: true,
		});

		this.setupInterceptors();
	}

	private setupInterceptors(): void {
		// Attach a bearer token when present, unless the caller opted out.
		this.client.interceptors.request.use((config) => {
			const skipAuth = config.headers?.["X-Skip-Auth"];
			const token = storage.getAccessToken();
			if (token && !skipAuth) {
				config.headers.Authorization = `Bearer ${token}`;
			}
			if (skipAuth) {
				delete config.headers["X-Skip-Auth"];
			}
			return config;
		});

		// Map errors and route 401s through the unauthorised handler, unless the
		// caller opted out (e.g. the current-user probe, where a 401 just means
		// "anonymous" and must not trigger a redirect).
		this.client.interceptors.response.use(
			(response) => response,
			async (error: AxiosError) => {
				const skipRedirect =
					error.config?.headers?.["X-Skip-Auth-Redirect"];
				if (error.response?.status === 401 && !skipRedirect) {
					logger.info("Received 401 response, clearing session");
					await this.handleUnauthorized();
				}
				throw this.createApiError(error);
			}
		);
	}

	private async handleUnauthorized(): Promise<void> {
		storage.clearTokens();
		if (this.onUnauthorized) {
			this.onUnauthorized();
		}
	}

	private createApiError(error: AxiosError): ApiError {
		const status = error.response?.status || 0;
		const data = error.response?.data as DjangoErrorResponse | undefined;

		let message = "An error occurred";
		let fieldErrors: Record<string, string[]> | undefined;

		if (data) {
			if (isDjangoDetailError(data)) {
				message = data.detail;
			} else if (isDjangoNonFieldErrors(data)) {
				message = data.non_field_errors[0] ?? message;
			} else if (isDjangoFieldErrors(data)) {
				fieldErrors = {};
				const fieldMessages: string[] = [];

				Object.entries(data).forEach(([field, errors]) => {
					if (errors) {
						const errorArray = Array.isArray(errors)
							? errors
							: [errors];
						fieldErrors![field] = errorArray;
						fieldMessages.push(`${field}: ${errorArray[0]}`);
					}
				});

				if (fieldMessages.length > 0) {
					message = fieldMessages[0];
				}
			} else if (typeof data === "string") {
				// Never pass raw HTML through as an error message.
				if (data.includes("<!DOCTYPE") || data.includes("<html")) {
					if (status === 403)
						message = "Access denied. Please check your permissions.";
					else if (status === 404) message = "Resource not found.";
					else if (status === 500)
						message = "Server error. Please try again later.";
					else message = `Request failed (${status})`;
				} else {
					message = data;
				}
			}
		}

		return {
			message,
			status,
			fieldErrors: fieldErrors ?? undefined,
		};
	}

	// Basic HTTP methods
	async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		const response = await this.client.get<T>(url, config);
		return response.data;
	}

	async post<T>(
		url: string,
		data?: unknown,
		config?: AxiosRequestConfig
	): Promise<T> {
		const response = await this.client.post<T>(url, data, config);
		return response.data;
	}

	async put<T>(
		url: string,
		data?: unknown,
		config?: AxiosRequestConfig
	): Promise<T> {
		const response = await this.client.put<T>(url, data, config);
		return response.data;
	}

	async patch<T>(
		url: string,
		data?: unknown,
		config?: AxiosRequestConfig
	): Promise<T> {
		const response = await this.client.patch<T>(url, data, config);
		return response.data;
	}

	async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		const response = await this.client.delete<T>(url, config);
		return response.data;
	}

	// Blob methods for file downloads
	async getBlob(url: string, config?: AxiosRequestConfig): Promise<Blob> {
		const response = await this.client.get(url, {
			...config,
			responseType: "blob",
		});
		return response.data;
	}

	async postBlob(
		url: string,
		data?: unknown,
		config?: AxiosRequestConfig
	): Promise<Blob> {
		const response = await this.client.post(url, data, {
			...config,
			responseType: "blob",
		});
		return response.data;
	}

	// Skip auth for public endpoints
	async getPublic<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		return this.get<T>(url, {
			...config,
			headers: { ...config?.headers, "X-Skip-Auth": "true" },
		});
	}

	async postPublic<T>(
		url: string,
		data?: unknown,
		config?: AxiosRequestConfig
	): Promise<T> {
		return this.post<T>(url, data, {
			...config,
			headers: { ...config?.headers, "X-Skip-Auth": "true" },
		});
	}

	// Configuration methods
	setUnauthorizedHandler(handler: () => void): void {
		this.onUnauthorized = handler;
	}
}

export const apiClient = new ApiClientService();
