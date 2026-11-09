import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import BrowseWAFloraAlphabeticalResultPage from "./BrowseWAFloraAlphabeticalResult.page";

expect.extend(toHaveNoViolations);

const renderPage = (path: string) => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={[path]}>
				<Routes>
					<Route
						path="/browse/family/:id"
						element={<BrowseWAFloraAlphabeticalResultPage />}
					/>
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("BrowseWAFloraAlphabeticalResultPage", () => {
	it("lists the families for a letter with the letter marked current", async () => {
		renderPage("/browse/family/z");
		expect(await screen.findByText("Zamiaceae")).toBeInTheDocument();
		const navs = screen.getAllByRole("navigation", {
			name: /^Result navigation/,
		});
		expect(navs).toHaveLength(2);
		expect(within(navs[0]).getByRole("link", { name: "Z" })).toHaveAttribute(
			"aria-current",
			"page"
		);
		expect(
			within(navs[0]).getByRole("link", { name: "Previous page" })
		).toHaveAttribute("href", "/browse/family/y");
		expect(
			within(navs[0]).queryByRole("link", { name: "Next page" })
		).toBeNull();
		expect(screen.getByTitle("Browse to Zamiaceae")).toHaveAttribute(
			"href",
			"/browse/family/22735"
		);
	});

	it("expands a family to its genera", async () => {
		renderPage("/browse/family/22735");
		expect(await screen.findByText("Macrozamia")).toBeInTheDocument();
		expect(
			screen.getByTitle("Browse to all families beginning with the letter Z")
		).toHaveAttribute("href", "/browse/family/z");
		expect(
			screen.getByTitle("Browse to all names in genus Macrozamia")
		).toHaveAttribute("href", "/search/advanced?genus=macrozamia");
	});

	it("warns when no family starts with the letter", async () => {
		renderPage("/browse/family/q");
		expect(
			await screen.findByText(/Nothing was found for the supplied letter/)
		).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage("/browse/family/z");
		await screen.findByText("Zamiaceae");
		expect(await axe(container)).toHaveNoViolations();
	});
});
