import type { ReactNode } from "react";
import { HelmetProvider } from "react-helmet-async";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { StoreProvider } from "./store.provider";
import { QueryProvider } from "./query.provider";
import { Toaster } from "@/shared/components/ui/sonner";
import { ErrorBoundary } from "@/shared/components/feedback/ErrorBoundary";
import { observer } from "mobx-react-lite";
import { useAppInitialisation } from "@/shared/hooks/useAppInitialisation";

import { LoadingProvider, useLoading } from "./loading.provider";

interface RootProviderProps {
	children: ReactNode;
}

// Renders the app once start-up has finished, with no loading screen or fade,
// so pages appear as they did on the original site.
const LoadingOrchestrator = observer(({ children }: RootProviderProps) => {
	const { loadingState } = useLoading();
	useAppInitialisation();
	return loadingState.isComplete ? <>{children}</> : null;
});

const AppContent = ({ children }: RootProviderProps) => {
	return (
		<div>
			<ErrorBoundary>
				<HelmetProvider>
					<QueryProvider>
						<TooltipProvider>
							<LoadingOrchestrator>{children}</LoadingOrchestrator>
							<Toaster />
						</TooltipProvider>
					</QueryProvider>
				</HelmetProvider>
			</ErrorBoundary>
		</div>
	);
};

// Root provider - establishes the provider hierarchy
export const RootProvider = ({ children }: RootProviderProps) => {
	return (
		<StoreProvider>
			<LoadingProvider>
				<AppContent>{children}</AppContent>
			</LoadingProvider>
		</StoreProvider>
	);
};
