import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
	it("lists volumes newest first and opens the current one", async () => {
		renderPage();
		const current = await screen.findByRole("button", {
			name: /Volume 37 \(Current Issue\)/,
		});
		expect(current).toHaveAttribute("aria-expanded", "true");
		expect(screen.getByRole("button", { name: /^Volume 36/ })).toHaveAttribute(
			"aria-expanded",
			"false"
		);
	});
	it("shows the issues of a volume when it is opened", async () => {
		renderPage();
		await userEvent.click(
			await screen.findByRole("button", { name: /^Volume 1$/ })
		);
		const issueLinks = await screen.findAllByRole("link", {
			name: /Number 1/,
		});
		expect(issueLinks.length).toBeGreaterThan(0);
		expect(screen.getByRole("link", { name: "Full Volume 1" })).toHaveAttribute(
			"href",
			"/nuytsia/volumes/1001"
		);
	});
	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		await screen.findByRole("button", { name: /Volume 37/ });
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
