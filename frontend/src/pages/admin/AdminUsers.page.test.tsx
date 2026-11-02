import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import { setMockUser } from "@/mocks/handlers";
import AdminUsersPage from "./AdminUsers.page";

expect.extend(toHaveNoViolations);

const renderPage = () => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={["/admin/users"]}>
				<AdminUsersPage />
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("AdminUsersPage", () => {
	beforeEach(() => setMockUser("quincey.otto"));
	afterEach(() => setMockUser(null));
	it("renders users from the mock API", async () => {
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
