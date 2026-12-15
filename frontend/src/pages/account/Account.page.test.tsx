import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import { StoreProvider } from "@/app/providers/store.provider";
import { setMockUser } from "@/mocks/handlers";
import AccountPage from "./Account.page";

expect.extend(toHaveNoViolations);

const renderPage = () => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<StoreProvider>
				<MemoryRouter initialEntries={["/account"]}>
					<AccountPage />
				</MemoryRouter>
			</StoreProvider>
		</QueryClientProvider>
	);
};

describe("AccountPage", () => {
	beforeEach(() => setMockUser("taplow.jed"));
	afterEach(() => setMockUser(null));

	it("shows the signed-in account as the original table", async () => {
		renderPage();
		expect(await screen.findByText("taplow.jed")).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { level: 1, name: "Your Account" })
		).toBeInTheDocument();
		expect(screen.getByText("Jed TAPLOW")).toBeInTheDocument();
		expect(screen.getByText("SpecimenBasic")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Change" })).toHaveAttribute(
			"href",
			"/account-password"
		);
	});

	it("shows the renewal date and amount of a paying account", async () => {
		setMockUser("marlowe.ida");
		renderPage();
		expect(await screen.findByText("AU$55")).toBeInTheDocument();
		expect(screen.getByText("Tuesday, 30 June 2099")).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		await screen.findByText("taplow.jed");
		expect(await axe(container)).toHaveNoViolations();
	});
});
