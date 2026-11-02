import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { RouterProvider, createMemoryRouter } from "react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { axe } from "jest-axe";
import { createTestQueryClient } from "@/test/providers";
import SearchNameResultPage from "./SearchNameResult.page";

const renderPage = (initialUrl: string) => {
	const router = createMemoryRouter(
		[{ path: "/search/name", element: <SearchNameResultPage /> }],
		{ initialEntries: [initialUrl] }
	);
	return render(
		<QueryClientProvider client={createTestQueryClient()}>
			<RouterProvider router={router} />
		</QueryClientProvider>
	);
};

describe("SearchNameResult page", () => {
	it("renders a matching fixture name from the search query", async () => {
		renderPage("/search/name?search=Xanthorrhoea");

		await waitFor(() =>
			expect(screen.getAllByText(/preissii/).length).toBeGreaterThan(0)
		);
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage("/search/name?search=Xanthorrhoea");

		await waitFor(() =>
			expect(screen.getAllByText(/preissii/).length).toBeGreaterThan(0)
		);

		const results = await axe(container);
		expect(results.violations).toEqual([]);
	});
});
