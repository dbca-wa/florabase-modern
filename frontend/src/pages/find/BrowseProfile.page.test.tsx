import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import { StoreProvider } from "@/app/providers/store.provider";
import BrowseProfilePage from "./BrowseProfile.page";

expect.extend(toHaveNoViolations);

// Leaflet needs a real browser layout, so the map is replaced by a stand-in.
vi.mock("@/features/taxa/components/DistributionMap", () => ({
	DistributionMap: () => <div role="region" aria-label="Distribution map" />,
}));

const renderPage = (id: number) => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<StoreProvider>
			<QueryClientProvider client={queryClient}>
				<MemoryRouter initialEntries={[`/browse/profile/${id}`]}>
					<Routes>
						<Route path="/browse/profile/:id" element={<BrowseProfilePage />} />
					</Routes>
				</MemoryRouter>
			</QueryClientProvider>
		</StoreProvider>
	);
};

describe("BrowseProfilePage", () => {
	it("shows the name, facts, description, photos and distribution", async () => {
		renderPage(85);
		const heading = await screen.findByRole("heading", { level: 1 });
		expect(heading).toHaveTextContent(
			"Macrozamia riedlei (Gaudich.) C.A.Gardner"
		);
		expect(heading).toHaveTextContent("Zamia");
		expect(screen.getByText("Not threatened")).toBeInTheDocument();
		expect(screen.getByText("Native to Western Australia")).toBeInTheDocument();
		expect(screen.getByText(/Tree or \(cycad\)/)).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { name: "Distribution" })
		).toBeInTheDocument();
		expect(
			screen.getAllByAltText(/^Photograph of Macrozamia riedlei/).length
		).toBeGreaterThan(0);
		expect(
			screen.getByRole("navigation", { name: "Breadcrumb" })
		).toHaveTextContent("Zamiaceae Horan.");
	});

	it("warns that a non-current name is not current", async () => {
		renderPage(140);
		expect(
			await screen.findByText(/This name is not current/)
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: "Not Current" })
		).toBeInTheDocument();
	});

	it("explains the threatened status", async () => {
		renderPage(1213);
		expect(
			await screen.findByRole("link", { name: "Threatened" })
		).toBeInTheDocument();
		expect(
			screen.getByText(/retains its ‘Threatened’ status/)
		).toBeInTheDocument();
	});

	it("shows the nothing found page for an unknown name", async () => {
		renderPage(9999999);
		expect(
			await screen.findByText("Nothing was found to display.")
		).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage(85);
		await screen.findByRole("heading", { level: 1 });
		expect(await axe(container)).toHaveNoViolations();
	});
});
