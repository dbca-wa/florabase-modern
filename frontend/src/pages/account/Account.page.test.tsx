import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import { setMockUser } from "@/mocks/handlers";
import AccountPage from "./Account.page";

expect.extend(toHaveNoViolations);

const renderPage = () => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={["/account"]}>
				<AccountPage />
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("AccountPage", () => {
	beforeEach(() => setMockUser("taplow.jed"));
	afterEach(() => setMockUser(null));
	it("renders the current account from the mock API", async () => {
		renderPage();
		expect(await screen.findByText("taplow.jed")).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		await screen.findByText("taplow.jed");
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
