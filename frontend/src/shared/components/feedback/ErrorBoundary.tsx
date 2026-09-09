import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import React from "react";

// Minimal shape of the global Sentry client used for error reporting. The full
// SDK is not a dependency here; this covers only the method we call.
interface SentryLike {
	captureException(
		error: Error,
		context?: {
			tags?: Record<string, string | undefined>;
			extra?: Record<string, unknown>;
		}
	): void;
}

interface ErrorBoundaryState {
	hasError: boolean;
	error?: Error;
	errorInfo?: React.ErrorInfo;
	errorId?: string;
}

interface ErrorBoundaryProps {
	children: React.ReactNode;
	fallback?: React.ComponentType<{
		error?: Error;
		reset: () => void;
		errorId?: string;
	}>;
	onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
	showDetails?: boolean;
}

export class ErrorBoundary extends React.Component<
	ErrorBoundaryProps,
	ErrorBoundaryState
> {
	constructor(props: ErrorBoundaryProps) {
		super(props);
		this.state = { hasError: false };
	}

	static getDerivedStateFromError(error: Error): ErrorBoundaryState {
		// Update state so the next render will show the fallback UI
		return {
			hasError: true,
			error,
			errorId: `error_${Date.now()}_${Math.random()
				.toString(36)
				.substr(2, 9)}`,
		};
	}

	componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
		// Log the error with context
		console.log("ErrorBoundary caught an error", {
			error: error.message,
			stack: error.stack,
			componentStack: errorInfo.componentStack,
			errorId: this.state.errorId,
		});

		// Update state with error info
		this.setState({ errorInfo });

		// Call custom error handler if provided
		this.props.onError?.(error, errorInfo);

		// Send to external error tracking service
		this.sendToErrorTracking(error, errorInfo);
	}

	private sendToErrorTracking(error: Error, errorInfo: React.ErrorInfo) {
		// Send to Sentry, LogRocket, etc.
		const sentry =
			typeof window !== "undefined"
				? (window as unknown as { Sentry?: SentryLike }).Sentry
				: undefined;
		if (sentry) {
			sentry.captureException(error, {
				tags: {
					component: "ErrorBoundary",
					errorId: this.state.errorId,
				},
				extra: {
					componentStack: errorInfo.componentStack,
					errorBoundary: true,
				},
			});
		}
	}

	private handleReset = () => {
		console.log("ErrorBoundary reset triggered", {
			errorId: this.state.errorId,
		});

		this.setState({
			hasError: false,
			error: undefined,
			errorInfo: undefined,
			errorId: undefined,
		});
	};

	private handleReload = () => {
		console.log("Page reload triggered from ErrorBoundary", {
			errorId: this.state.errorId,
		});
		window.location.reload();
	};

	private handleGoHome = () => {
		console.log("Navigate to home triggered from ErrorBoundary", {
			errorId: this.state.errorId,
		});
		window.location.href = "/";
	};

	private getErrorMessage(error?: Error): string {
		if (!error) return "An unexpected error occurred";

		// Provide user-friendly messages for common errors
		if (error.message.includes("ChunkLoadError")) {
			return "Failed to load application resources. Please refresh the page.";
		}

		if (error.message.includes("Network Error")) {
			return "Network connection issue. Please check your internet connection.";
		}

		if (error.message.includes("TypeError")) {
			return "A technical error occurred. Our team has been notified.";
		}

		return "Something went wrong. Please try again.";
	}

	private getErrorSeverity(error?: Error): "high" | "medium" | "low" {
		if (!error) return "medium";

		if (error.message.includes("ChunkLoadError")) return "low";
		if (error.message.includes("Network Error")) return "medium";
		if (error.message.includes("TypeError")) return "high";

		return "medium";
	}

	render() {
		if (this.state.hasError) {
			const { fallback: FallbackComponent, showDetails = false } =
				this.props;

			// Use custom fallback if provided
			if (FallbackComponent) {
				return (
					<FallbackComponent
						error={this.state.error}
						reset={this.handleReset}
						errorId={this.state.errorId}
					/>
				);
			}

			// Default fallback UI
			const errorMessage = this.getErrorMessage(this.state.error);
			const severity = this.getErrorSeverity(this.state.error);

			return (
				<div className="flex items-center justify-center min-h-screen p-4 bg-background">
					<Card className="w-full max-w-md">
						<CardHeader className="text-center">
							<div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
								<AlertTriangle className="h-6 w-6 text-destructive" />
							</div>
							<CardTitle className="text-xl">
								Oops! Something went wrong
							</CardTitle>
							<CardDescription>{errorMessage}</CardDescription>
						</CardHeader>

						<CardContent className="space-y-4">
							{/* Error severity indicator */}
							<Alert
								variant={
									severity === "high"
										? "destructive"
										: "default"
								}
							>
								<AlertTriangle className="h-4 w-4" />
								<AlertDescription>
									{severity === "high" &&
										"Critical error detected. Please contact support if this persists."}
									{severity === "medium" &&
										"Temporary issue detected. Please try again."}
									{severity === "low" &&
										"Minor issue detected. A page refresh should resolve this."}
								</AlertDescription>
							</Alert>

							{/* Error details (collapsible) */}
							{showDetails && this.state.error && (
								<details className="text-xs text-muted-foreground">
									<summary className="cursor-pointer font-medium hover:text-foreground">
										Error details{" "}
										{this.state.errorId &&
											`(ID: ${this.state.errorId})`}
									</summary>
									<div className="mt-2 space-y-2">
										<div>
											<strong>Error:</strong>
											<pre className="mt-1 whitespace-pre-wrap break-all bg-muted p-2 rounded text-xs">
												{this.state.error.message}
											</pre>
										</div>

										{this.state.error.stack && (
											<div>
												<strong>Stack trace:</strong>
												<pre className="mt-1 whitespace-pre-wrap break-all bg-muted p-2 rounded text-xs max-h-32 overflow-y-auto">
													{this.state.error.stack}
												</pre>
											</div>
										)}

										{this.state.errorInfo
											?.componentStack && (
											<div>
												<strong>
													Component stack:
												</strong>
												<pre className="mt-1 whitespace-pre-wrap break-all bg-muted p-2 rounded text-xs max-h-32 overflow-y-auto">
													{
														this.state.errorInfo
															.componentStack
													}
												</pre>
											</div>
										)}
									</div>
								</details>
							)}

							{/* Action buttons */}
							<div className="flex flex-col gap-2 pt-2">
								<Button
									onClick={this.handleReset}
									className="w-full"
									variant="default"
								>
									<RefreshCw className="mr-2 h-4 w-4" />
									Try Again
								</Button>

								<div className="flex gap-2">
									<Button
										onClick={this.handleReload}
										variant="outline"
										className="flex-1"
									>
										<RefreshCw className="mr-2 h-4 w-4" />
										Reload Page
									</Button>

									<Button
										onClick={this.handleGoHome}
										variant="outline"
										className="flex-1"
									>
										<Home className="mr-2 h-4 w-4" />
										Go Home
									</Button>
								</div>
							</div>

							{/* Support info */}
							<div className="text-center text-xs text-muted-foreground pt-2 border-t">
								<p>
									If this problem persists, please contact
									support
									{this.state.errorId && (
										<span className="block mt-1 font-mono">
											Error ID: {this.state.errorId}
										</span>
									)}
								</p>
							</div>
						</CardContent>
					</Card>
				</div>
			);
		}

		return this.props.children;
	}
}
