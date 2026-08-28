import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import HelpFixNamePage from "./HelpFixName.page";

expect.extend(toHaveNoViolations);

// Render the correction form inside the providers it depends on (router with a
// name id in the path and a query client), using a fresh client per render so
// no cache leaks between tests. A sibling route stands in for the help landing
// page the form navigates to on success.
const renderPage = () => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={["/help/fix-name/12345"]}>
				<Routes>
					<Route
						path="/help/fix-name/:id"
						element={<HelpFixNamePage />}
					/>
					<Route path="/help" element={<div>Help home</div>} />
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("HelpFixNamePage", () => {
	it("submits a correction and confirms success", async () => {
		const user = userEvent.setup();
		renderPage();

		await user.type(screen.getByLabelText(/Your Name/), "Jane Botanist");
		await user.type(
			screen.getByLabelText(/Email Address/),
			"jane@example.com"
		);

		// Radix Select is opened and chosen via keyboard for jsdom stability.
		await user.click(
			screen.getByRole("combobox", { name: /Action Required/ })
		);
		await user.click(
			await screen.findByRole("option", {
				name: /Correct incorrect information/,
			})
		);

		await user.type(
			screen.getByLabelText(/Reason for Correction/),
			"The author citation is incorrect."
		);

		await user.click(screen.getByRole("button", { name: /^Submit/ }));

		// A successful submission redirects to the help landing page.
		expect(await screen.findByText(/Help home/)).toBeInTheDocument();
	});

	it("shows validation messages when required fields are empty", async () => {
		const user = userEvent.setup();
		renderPage();

		await user.click(screen.getByRole("button", { name: /^Submit/ }));

		expect(
			await screen.findByText(/Please enter your name/)
		).toBeInTheDocument();
		expect(
			screen.getByText(/Please enter your email address/)
		).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();

		await screen.findByLabelText(/Your Name/);

		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
