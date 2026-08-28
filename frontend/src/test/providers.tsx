import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Test-only provider factory. Each render gets a fresh QueryClient with retries
// disabled so failing requests surface immediately instead of being retried.
export const createTestQueryClient = () =>
	new QueryClient({
		defaultOptions: {
			queries: { retry: false, gcTime: 0, staleTime: 0 },
		},
	});

export const withQueryClient = (client = createTestQueryClient()) => {
	const Wrapper = ({ children }: { children: ReactNode }) => (
		<QueryClientProvider client={client}>{children}</QueryClientProvider>
	);
	return Wrapper;
};
