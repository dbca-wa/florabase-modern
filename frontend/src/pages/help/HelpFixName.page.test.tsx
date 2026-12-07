import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import HelpFixNamePage from "./HelpFixName.page";

expect.extend(toHaveNoViolations);

// Render the correction form inside the providers it depends on, using a fresh
// query client per render so no cache leaks between tests. A sibling route
// stands in for the completion page the form moves to.
const renderPage = () => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={["/help/fixname/85"]}>
				<Routes>
					<Route path="/help/fixname/:id" element={<HelpFixNamePage />} />
					<Route path="/help/fixname/complete" element={<div>Sent</div>} />
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("HelpFixNamePage", () => {
	it("shows the name being corrected", async () => {
		renderPage();
		const heading = await screen.findByRole("heading", { level: 1 });
		await waitFor(() => expect(heading).toHaveTextContent(/Macrozamia/));
	});

	it("sends a correction and moves to the completion page", async () => {
		const user = userEvent.setup();
		renderPage();
		await user.type(screen.getByLabelText(/Your Name/), "Jane Botanist");
		await user.type(screen.getByLabelText(/Your Email/), "jane@example.com");
		await user.selectOptions(
			screen.getByLabelText(/Reason for correction/),
			"Spelling correction"
		);
		await user.click(screen.getByRole("button", { name: "Submit" }));
		expect(await screen.findByText("Sent")).toBeInTheDocument();
	});

	it("shows the original's messages when required fields are empty", async () => {
		const user = userEvent.setup();
		renderPage();
		await user.click(screen.getByRole("button", { name: "Submit" }));
		expect(
			await screen.findByText(/We were not able to process your form/)
		).toBeInTheDocument();
		expect(
			screen.getAllByText("Please provide a value for this field.")
		).toHaveLength(3);
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		await screen.findByLabelText(/Your Name/);
		expect(await axe(container)).toHaveNoViolations();
	});
});
