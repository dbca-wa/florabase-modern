import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { axe, toHaveNoViolations } from "jest-axe";
import { StoreProvider } from "@/app/providers/store.provider";
import { rootStore } from "@/app/stores/root.store";
import { setMockUser } from "@/mocks/handlers";
import LoginPage from "./Login.page";

expect.extend(toHaveNoViolations);

const renderPage = () => {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return render(
		<QueryClientProvider client={queryClient}>
			<StoreProvider>
				<MemoryRouter initialEntries={["/auth/login"]}>
					<LoginPage />
				</MemoryRouter>
			</StoreProvider>
		</QueryClientProvider>
	);
};

describe("LoginPage", () => {
	beforeEach(() => {
		setMockUser(null);
		rootStore.authStore.reset();
	});
	afterEach(() => setMockUser(null));

	it("shows the original sign in card", () => {
		renderPage();
		expect(
			screen.getByRole("heading", { level: 1, name: "Sign In" })
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: "Forgotten your password?" })
		).toHaveAttribute("href", "/help/forgotten");
	});

	it("signs in a user against the mock auth handler", async () => {
		renderPage();
		await userEvent.type(screen.getByLabelText(/username/i), "quincey.otto");
		await userEvent.type(screen.getByLabelText(/password/i), "Example-pass1");
		await userEvent.click(screen.getByRole("button", { name: "Sign In" }));
		await waitFor(() => expect(rootStore.authStore.isAuthenticated).toBe(true));
		expect(rootStore.authStore.isAdmin).toBe(true);
	});

	it("checks the fields before sending them", async () => {
		renderPage();
		await userEvent.click(screen.getByRole("button", { name: "Sign In" }));
		expect(
			await screen.findAllByText("Please provide a value for this field.")
		).toHaveLength(2);
		expect(rootStore.authStore.isAuthenticated).toBe(false);
	});

	it("reports a failed sign in", async () => {
		renderPage();
		await userEvent.type(screen.getByLabelText(/username/i), "nobody.here");
		await userEvent.type(screen.getByLabelText(/password/i), "Example-pass1");
		await userEvent.click(screen.getByRole("button", { name: "Sign In" }));
		expect(
			await screen.findByText(/Authentication failed/)
		).toBeInTheDocument();
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		expect(await axe(container)).toHaveNoViolations();
	});
});
