import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import FloraInFocusPage from "./FloraInFocus.page";

expect.extend(toHaveNoViolations);

// Render the page inside the providers it depends on (router + query client),
// using a fresh client per render so no cache leaks between tests.
const renderPage = () => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={["/in-focus"]}>
				<FloraInFocusPage />
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("FloraInFocusPage", () => {
	it("renders feature posts from the mock API", async () => {
		renderPage();

		expect(
			await screen.findByText("Wildflowers of the Wheatbelt")
		).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();

		// Wait for content so axe checks the resolved page, not the loader.
		await screen.findByText("Wildflowers of the Wheatbelt");

		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
