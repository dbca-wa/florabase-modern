import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import NuytsiaIssuesPage from "./NuytsiaIssues.page";

expect.extend(toHaveNoViolations);

// Render the page inside the providers it depends on (router + query client),
// using a fresh client per render so no cache leaks between tests.
const renderPage = () => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={["/nuytsia/issues"]}>
				<NuytsiaIssuesPage />
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("NuytsiaIssuesPage", () => {
	it("renders issues grouped by volume from the mock API", async () => {
		renderPage();

		// The most recent fixture volume label appears once data resolves.
		expect(
			await screen.findByRole("button", { name: /Volume 34/ })
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /Volume 33/ })
		).toBeInTheDocument();

		// A fixture issue is listed under its volume.
		const issueLinks = await screen.findAllByRole("link", {
			name: /Number 1/,
		});
		expect(issueLinks.length).toBeGreaterThan(0);
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();

		// Wait for content so axe checks the resolved page, not the loader.
		await screen.findByRole("button", { name: /Volume 34/ });

		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
