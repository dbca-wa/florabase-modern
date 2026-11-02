import { describe, it, expect } from "vitest";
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
	it("signs in a user against the mock auth handler", async () => {
		setMockUser(null);
		rootStore.authStore.reset();
		renderPage();

		await userEvent.type(screen.getByLabelText(/username/i), "quincey.otto");
		await userEvent.type(screen.getByLabelText(/password/i), "secret");
		await userEvent.click(screen.getByRole("button", { name: /sign in/i }));

		await waitFor(() => expect(rootStore.authStore.isAuthenticated).toBe(true));
		expect(rootStore.authStore.isAdmin).toBe(true);
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});
