import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import BrowseInteractiveFloraKeysPage from "./BrowseInteractiveFloraKeys.page";

expect.extend(toHaveNoViolations);

const renderPage = () => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={["/keys"]}>
				<BrowseInteractiveFloraKeysPage />
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("BrowseInteractiveFloraKeysPage", () => {
	it("renders available keys from the mock API", async () => {
		renderPage();
		expect(
			await screen.findByText(
				"Key to the genera of Western Australia"
			)
		).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		await screen.findByText("Key to the genera of Western Australia");
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
