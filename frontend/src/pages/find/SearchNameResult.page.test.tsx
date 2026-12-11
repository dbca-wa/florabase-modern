import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import SearchNameResultPage from "./SearchNameResult.page";
import SearchWAFloraPage from "./SearchWAFlora.page";

expect.extend(toHaveNoViolations);

const renderPage = (path: string) => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={[path]}>
				<Routes>
					<Route path="/search/quick" element={<SearchNameResultPage />} />
					<Route path="/search/advanced" element={<SearchWAFloraPage />} />
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("quick search results", () => {
	it("lists matching names with the records shown and page navigation", async () => {
		renderPage("/search/quick?q=Xanthorrhoea");
		expect(
			await screen.findByText(/Displaying records 1–/)
		).toBeInTheDocument();
		expect(screen.getAllByText(/preissii/).length).toBeGreaterThan(0);
		const navs = screen.getAllByRole("navigation", {
			name: /^Result navigation/,
		});
		expect(navs).toHaveLength(2);
		expect(within(navs[0]).getByRole("link", { name: "1" })).toHaveAttribute(
			"aria-current",
			"page"
		);
	});

	it("says so when nothing matches", async () => {
		renderPage("/search/quick?q=zzzzq");
		expect(
			await screen.findByText(/Nothing was found for your search/)
		).toBeInTheDocument();
	});

	it("rejects an invalid page number", async () => {
		renderPage("/search/quick?q=acacia&page=abc");
		expect(await screen.findByText("400 Bad Request")).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage("/search/quick?q=Xanthorrhoea");
		await screen.findByText(/Displaying records/);
		expect(await axe(container)).toHaveNoViolations();
	});
});

describe("advanced search", () => {
	it("shows the form with every group of fields", () => {
		renderPage("/search/advanced");
		for (const legend of [
			"Name",
			"Status",
			"Descriptive Information",
			"Distribution",
		]) {
			expect(screen.getByText(legend, { selector: "legend" })).toBeVisible();
		}
		expect(screen.getByLabelText("Genus")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Search" })).toBeInTheDocument();
	});

	it("asks for more terms when the query has none", () => {
		renderPage("/search/advanced?genus=");
		expect(screen.getByRole("alert")).toHaveTextContent(
			"More search terms required"
		);
	});

	it("shows results with the terms searched", async () => {
		renderPage("/search/advanced?genus=xanthorrhoea");
		expect(
			await screen.findByText(/for your search terms/)
		).toBeInTheDocument();
		expect(screen.getByText("Genus: xanthorrhoea")).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage("/search/advanced");
		expect(await axe(container)).toHaveNoViolations();
	});
});
