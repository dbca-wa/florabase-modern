// Re-export the ApiError from your ApiClientService to keep it consistent
export interface ApiError {
	message: string;
	code: string;
	status: number;
	timestamp: string;
	path?: string;
}

// Simple service result wrapper - used by service layer
export interface ServiceResult<T> {
	data: T;
	success: boolean;
	error?: string;
	metadata?: {
		requestId?: string;
		duration?: number;
		cached?: boolean;
	};
}

// HTTP Method types
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

// Common pagination types
export interface PaginationParams {
	page?: number;
	limit?: number;
	offset?: number;
}

// Generic pagination envelope (client-shaped). The Django-aligned
// PaginatedResponse used by the API client is declared further below.
export interface EnvelopePaginatedResponse<T> {
	data: T[];
	pagination: {
		page: number;
		limit: number;
		total: number;
		totalPages: number;
		hasNext: boolean;
		hasPrev: boolean;
	};
}

// Search and filtering
export interface SearchParams {
	query?: string;
	filters?: Record<string, unknown>;
	sort?: string;
	order?: "asc" | "desc";
}

// Generic response envelope. The Django-aligned ApiResponse used by the API
// client is declared further below.
export interface EnvelopeResponse<T> {
	data: T;
	message?: string;
	status: number;
}

export interface ApiListResponse<T> extends EnvelopeResponse<T[]> {
	pagination?: EnvelopePaginatedResponse<T>["pagination"];
}

// Request configuration
export interface RequestConfig {
	timeout?: number;
	retries?: number;
	skipAuth?: boolean;
	skipCSRF?: boolean;
	silent?: boolean; // Don't log errors
}

// File upload types
export interface UploadResponse {
	filename: string;
	originalName: string;
	size: number;
	mimeType: string;
	url: string;
	uploadedAt: string;
}

// Common field validation error
export interface ValidationError {
	field: string;
	message: string;
	code: string;
}

export interface ValidationErrorResponse {
	message: string;
	errors: ValidationError[];
}

// Health check response
export interface HealthCheckResponse {
	status: "healthy" | "unhealthy";
	timestamp: string;
	version?: string;
	services?: Record<string, "up" | "down">;
}

// Request metadata for logging/tracing
export interface RequestMetadata {
	requestId: string;
	startTime: number;
	endTime?: number;
	duration?: number;
	method: HttpMethod;
	url: string;
	statusCode?: number;
}

// Utility types for API endpoints
export type EndpointFunction<T = string> = (...args: unknown[]) => T;
export type ApiEndpoint = string | EndpointFunction;

// Error codes that your app might use
export enum ApiErrorCode {
	// Network errors
	NETWORK_ERROR = "NETWORK_ERROR",
	TIMEOUT_ERROR = "TIMEOUT_ERROR",

	// Auth errors
	UNAUTHORIZED = "UNAUTHORIZED",
	FORBIDDEN = "FORBIDDEN",
	TOKEN_EXPIRED = "TOKEN_EXPIRED",

	// Client errors
	BAD_REQUEST = "BAD_REQUEST",
	NOT_FOUND = "NOT_FOUND",
	VALIDATION_ERROR = "VALIDATION_ERROR",
	CONFLICT = "CONFLICT",

	// Server errors
	INTERNAL_ERROR = "INTERNAL_ERROR",
	SERVICE_UNAVAILABLE = "SERVICE_UNAVAILABLE",

	// Custom business logic errors
	UNKNOWN_ERROR = "UNKNOWN_ERROR",
}

// Helper type for creating service methods
export type ServiceMethod<TInput, TOutput> = (
	input: TInput,
	config?: RequestConfig
) => Promise<ServiceResult<TOutput>>;

// Helper type for API client methods
export type ApiClientMethod<TInput, TOutput> = (
	input: TInput,
	config?: RequestConfig
) => Promise<TOutput>;

// AXIOS RESPONSE AND ERRORS =================================================
// Base error types for individual field errors
export type FieldError = string | string[];

// Django field validation errors - object with field names as keys
export interface DjangoFieldErrors {
	[fieldName: string]: FieldError;
}

// Django non-field errors (cross-field validation)
export interface DjangoNonFieldErrors {
	non_field_errors: string[];
}

// Django detail errors (simple message)
export interface DjangoDetailError {
	detail: string;
}

// Django message errors (custom message)
export interface DjangoMessageError {
	message: string;
}

// Combined Django error response - can be any combination of the above
export type DjangoErrorResponse =
	| DjangoFieldErrors
	| DjangoNonFieldErrors
	| DjangoDetailError
	| DjangoMessageError
	| (DjangoFieldErrors & DjangoNonFieldErrors)
	| (DjangoFieldErrors & DjangoDetailError)
	| (DjangoFieldErrors & DjangoMessageError)
	| string; // Sometimes Django just returns a string

// Axios error response structure
export interface AxiosErrorResponse {
	response?: {
		data: DjangoErrorResponse;
		status: number;
		statusText: string;
	};
	message?: string;
	code?: string;
}

// Successful response wrapper
export interface ApiResponse<T> {
	data: T;
	status: number;
	statusText: string;
}

// Paginated response (for lists like users)
export interface PaginatedResponse<T> {
	results?: T[]; // Sometimes Django uses 'results'
	users?: T[]; // Your API uses 'users'
	total_results: number;
	total_pages: number;
	page?: number;
	page_size?: number;
}

// Type guards to check error types
export const isDjangoFieldErrors = (
	error: DjangoErrorResponse
): error is DjangoFieldErrors => {
	return (
		typeof error === "object" &&
		error !== null &&
		!("non_field_errors" in error) &&
		!("detail" in error) &&
		!("message" in error)
	);
};

export const isDjangoNonFieldErrors = (
	error: DjangoErrorResponse
): error is DjangoNonFieldErrors => {
	return (
		typeof error === "object" &&
		error !== null &&
		"non_field_errors" in error
	);
};

export const isDjangoDetailError = (
	error: DjangoErrorResponse
): error is DjangoDetailError => {
	return typeof error === "object" && error !== null && "detail" in error;
};

export const isDjangoMessageError = (
	error: DjangoErrorResponse
): error is DjangoMessageError => {
	return typeof error === "object" && error !== null && "message" in error;
};

export const isStringError = (error: DjangoErrorResponse): error is string => {
	return typeof error === "string";
};
