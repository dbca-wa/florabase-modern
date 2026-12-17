import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import { setMockUser } from "@/mocks/handlers";
import AdminUsersPage from "./AdminUsers.page";

expect.extend(toHaveNoViolations);

const renderPage = (path = "/admin/users?letter=t") => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={[path]}>
				<AdminUsersPage />
			</MemoryRouter>
		</QueryClientProvider>
	);
};

describe("AdminUsersPage", () => {
	beforeEach(() => setMockUser("quincey.otto"));
	afterEach(() => setMockUser(null));

	it("lists the users filed under the chosen letter", async () => {
		renderPage();
		expect(await screen.findByText("taplow.jed")).toBeInTheDocument();
		expect(screen.getByText("trevena.zara")).toBeInTheDocument();
		expect(screen.queryByText("ashby.finn")).not.toBeInTheDocument();
		const current = screen
			.getAllByRole("link", { name: "T" })
			.map((link) => link.getAttribute("aria-current"));
		expect(current).toContain("page");
	});

	it("opens on the first letter when none is chosen", async () => {
		renderPage("/admin/users");
		expect(await screen.findByText("ashby.finn")).toBeInTheDocument();
	});

	it("shows the administration tasks", async () => {
		renderPage();
		await screen.findByText("taplow.jed");
		expect(screen.getByRole("link", { name: "All Users" })).toHaveAttribute(
			"aria-current",
			"page"
		);
		expect(screen.getByLabelText("Search for a user")).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		await screen.findByText("taplow.jed");
		expect(await axe(container)).toHaveNoViolations();
	});
});
