import { afterEach, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import { setMockUser } from "@/mocks/handlers";
import { specimenRecords } from "@/mocks/fixtures/specimens";
import SearchHerbariumPage from "./SearchHerbarium.page";

expect.extend(toHaveNoViolations);

const restricted = specimenRecords.find(
	(s) => s.conservation_code !== null && s.name_id !== null
);
const genus = restricted?.name.split(" ")[0] ?? "";

const renderPage = (path: string) => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={[path]}>
				<Routes>
					<Route path="/search/specimen" element={<SearchHerbariumPage />} />
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("SearchHerbarium page", () => {
	afterEach(() => setMockUser(null));

	it("shows the search form with its three groups of fields", () => {
		renderPage("/search/specimen");
		for (const legend of [
			"Identification",
			"Collector / ID",
			"Location / Transfer",
		]) {
			expect(screen.getByText(legend, { selector: "legend" })).toBeVisible();
		}
		expect(screen.getByLabelText("Sheet Number")).toBeInTheDocument();
	});

	it("asks for more terms when only the state is given", () => {
		renderPage("/search/specimen?state=WA&type=sum");
		expect(screen.getByRole("alert")).toHaveTextContent(
			"More search terms required"
		);
	});

	it("lists sheets in summary form with their barcodes", async () => {
		setMockUser("marlowe.ida");
		renderPage(`/search/specimen?genus=${genus}&state=WA&type=sum`);
		expect(
			await screen.findByText(/Displaying records 1–/)
		).toBeInTheDocument();
		expect(screen.getAllByText(/^PERTH \d{8}$/).length).toBeGreaterThan(0);
	});

	it("gives full access the precise location of a restricted taxon", async () => {
		setMockUser("marlowe.ida");
		renderPage(`/search/specimen?sheetno=${restricted?.id}&state=WA&type=all`);
		expect(
			(await screen.findAllByText("Location (DMS):")).length
		).toBeGreaterThan(0);
		expect(screen.queryByText("Nearest Named Place:")).not.toBeInTheDocument();
	});

	it("gives basic access only the nearest named place of a restricted taxon", async () => {
		setMockUser("taplow.jed");
		renderPage(`/search/specimen?sheetno=${restricted?.id}&state=WA&type=all`);
		expect(
			(await screen.findAllByText("Nearest Named Place:")).length
		).toBeGreaterThan(0);
		expect(screen.queryByText("Location (DMS):")).not.toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage("/search/specimen");
		expect(await axe(container)).toHaveNoViolations();
	});
});
