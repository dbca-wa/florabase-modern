import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import { nuytsiaArticles } from "@/mocks/fixtures/nuytsia";
import NuytsiaArticleDetailPage from "./NuytsiaArticleDetail.page";
expect.extend(toHaveNoViolations);
// An article that carries an abstract and a submission date exercises every block of the page.
const article = nuytsiaArticles.find((a) => a.abstract && a.received_date);
if (!article) throw new Error("The fixtures need an article with an abstract");
const renderPage = (id: number) => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={[`/nuytsia/article/${id}`]}>
				<Routes>
					<Route
						path="/nuytsia/article/:id"
						element={<NuytsiaArticleDetailPage />}
					/>
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	);
};
describe("NuytsiaArticleDetailPage", () => {
	it("shows the article with its breadcrumb and publication details", async () => {
		renderPage(article.id);
		expect(
			await screen.findByRole("heading", { level: 2 })
		).toBeInTheDocument();
		expect(
			screen.getByRole("navigation", { name: "Breadcrumb" })
		).toBeInTheDocument();
		expect(screen.getByText(/^Permalink:/)).toBeInTheDocument();
		expect(screen.getByText(/^Submitted:/)).toBeInTheDocument();
		expect(screen.getByText(/^Published:/)).toBeInTheDocument();
	});
	it("reports an article that does not exist", async () => {
		renderPage(999999);
		expect(
			await screen.findByText("The requested article could not be found.")
		).toBeInTheDocument();
	});
	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage(article.id);
		await screen.findByText(/^Permalink:/);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
