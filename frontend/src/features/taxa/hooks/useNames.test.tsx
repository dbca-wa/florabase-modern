import { describe, it, expect } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { withQueryClient } from "@/test/providers";
import { useNameSearch } from "./useNames";

// Runs the hook against the shared MSW handlers.
describe("useNameSearch", () => {
	it("resolves search results through the query client", async () => {
		const { result } = renderHook(() => useNameSearch({}), {
			wrapper: withQueryClient(),
		});

		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(result.current.data?.count).toBeGreaterThan(0);
	});

	it("passes filters through to the request", async () => {
		const { result } = renderHook(
			() => useNameSearch({ search: "Xanthorrhoea" }),
			{
				wrapper: withQueryClient(),
			}
		);

		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(result.current.data?.count).toBe(9);
		expect(result.current.data?.results[0].genus).toBe("Xanthorrhoea");
	});
});
