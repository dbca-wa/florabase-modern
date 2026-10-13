import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import FloraInFocusPage from "./FloraInFocus.page";

expect.extend(toHaveNoViolations);

// Render the page inside the providers it depends on (router + query client),
// using a fresh client per render so no cache leaks between tests.
const renderPage = (path = "/in-focus") => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={[path]}>
				<Routes>
					<Route path="/in-focus" element={<FloraInFocusPage />} />
					<Route path="/in-focus/tag/:tag" element={<FloraInFocusPage />} />
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("FloraInFocusPage", () => {
	it("lists posts newest first with the tag list", async () => {
		renderPage();
		const titles = await screen.findAllByRole("heading", { level: 2 });
		expect(titles[0]).toHaveTextContent("Plant of the Month");
		expect(titles[0].nextElementSibling).toHaveTextContent("January 2027.");
		expect(
			await screen.findByRole("link", { name: /Plant of the Month\s*73/ })
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "All Items" })).toHaveAttribute(
			"aria-current",
			"true"
		);
	});

	it("shows only the posts with the selected tag", async () => {
		renderPage("/in-focus/tag/nuytsia");
		const titles = await screen.findAllByRole("heading", { level: 2 });
		expect(titles.length).toBeGreaterThan(0);
		for (const title of titles)
			expect(title).toHaveTextContent("New to Nuytsia");
		expect(screen.getByRole("link", { name: /Nuytsia\s*22/ })).toHaveAttribute(
			"aria-current",
			"true"
		);
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		await screen.findAllByRole("heading", { level: 2 });
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
