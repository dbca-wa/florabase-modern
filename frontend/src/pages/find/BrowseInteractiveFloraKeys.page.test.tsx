import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import BrowseInteractiveFloraKeysPage from "./BrowseInteractiveFloraKeys.page";
import BrowseKeysByTaxonPage from "./BrowseKeysByTaxon.page";
import BrowseKeyWageneraPage from "./BrowseKeyWagenera.page";

expect.extend(toHaveNoViolations);

const renderPage = (path: string) => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={[path]}>
				<Routes>
					<Route path="/keys" element={<BrowseInteractiveFloraKeysPage />} />
					<Route
						path="/keys/taxon/:taxon?"
						element={<BrowseKeysByTaxonPage />}
					/>
					<Route path="/keys/wagenera" element={<BrowseKeyWageneraPage />} />
					<Route
						path="/keys/wagenera/references"
						element={<BrowseKeyWageneraPage />}
					/>
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("keys pages", () => {
	it("lists the curated keys with links that open them", async () => {
		renderPage("/keys");
		expect(await screen.findByText("AusGrass 3")).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: "Open the Key to Genera" })
		).toHaveAttribute("href", "/science/key/wagenera/normal.ink");
		expect(screen.getByRole("link", { name: /Gentianaceae/ })).toHaveAttribute(
			"href",
			"/keys/wagenera/ink/22893.ink"
		);
	});

	it("lists the keys for a name", async () => {
		renderPage("/keys/taxon/22893");
		expect(await screen.findByRole("link", { name: "Run" })).toHaveAttribute(
			"href",
			"/keys/wagenera/ink/22893.ink"
		);
	});

	it("shows nothing found for a name without keys", async () => {
		renderPage("/keys/taxon/85");
		expect(await screen.findByText("Nothing Found")).toBeInTheDocument();
	});

	it("shows the WAGenera references with their subject notes", () => {
		renderPage("/keys/wagenera/references");
		expect(screen.getByRole("heading", { name: /^A/ })).toBeInTheDocument();
		expect(screen.getByText("Notes")).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage("/keys");
		await screen.findByText("AusGrass 3");
		expect(await axe(container)).toHaveNoViolations();
	});

	it("has no detectable accessibility violations on the WAGenera page", async () => {
		const { container } = renderPage("/keys/wagenera");
		expect(await axe(container)).toHaveNoViolations();
	});
});
