import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import FloraStatisticsPage from "./FloraStatistics.page";

expect.extend(toHaveNoViolations);

const renderPage = (path = "/statistics") => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={[path]}>
				<Routes>
					<Route path="/statistics/:year?" element={<FloraStatisticsPage />} />
					<Route path="/404" element={<div>Not found</div>} />
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("FloraStatisticsPage", () => {
	it("shows the latest year with its table and definitions", async () => {
		renderPage();
		expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(
			"Western Australian Flora Statistics"
		);
		const table = await screen.findByRole("table");
		expect(
			within(table).getByRole("columnheader", { name: "Total" })
		).toBeInTheDocument();
		expect(
			within(table).getByRole("rowheader", { name: "Total Names" })
		).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { level: 2, name: "Definitions" })
		).toBeInTheDocument();
		expect(screen.getByText("Taxon (plural: Taxa)")).toBeInTheDocument();
	});

	it("marks the requested year in the year navigation", async () => {
		renderPage("/statistics/2010");
		const link = await screen.findByRole("link", { name: "2010" });
		expect(link).toHaveAttribute("aria-current", "page");
	});

	it("sends an unpublished year to the not found page", async () => {
		renderPage("/statistics/1900");
		expect(await screen.findByText("Not found")).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		await screen.findByRole("table");
		expect(await axe(container)).toHaveNoViolations();
	});
});
