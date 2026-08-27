// Lightweight logger used across the app and by the shared apiClient.
//
// In development it logs to the console; in production it stays quiet by default
// (errors still surface). This mirrors the logging surface used by the other DBCA
// apps so services and hooks can log consistently.

type LogContext = Record<string, unknown>;

const isDev = import.meta.env.DEV;

export const logger = {
	debug(message: string, context?: LogContext): void {
		if (isDev) console.debug(`[florabase] ${message}`, context ?? "");
	},

	info(message: string, context?: LogContext): void {
		if (isDev) console.info(`[florabase] ${message}`, context ?? "");
	},

	warn(message: string, context?: LogContext): void {
		console.warn(`[florabase] ${message}`, context ?? "");
	},

	error(message: string, context?: LogContext): void {
		console.error(`[florabase] ${message}`, context ?? "");
	},
};
