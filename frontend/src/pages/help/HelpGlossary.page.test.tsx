import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { axe, toHaveNoViolations } from "jest-axe";
import { glossary } from "@/features/help/data/glossary";
import HelpGlossaryPage from "./HelpGlossary.page";

expect.extend(toHaveNoViolations);

const renderPage = () =>
	render(
		<MemoryRouter initialEntries={["/help/glossary"]}>
			<HelpGlossaryPage />
		</MemoryRouter>
	);

describe("HelpGlossaryPage", () => {
	it("lists every term under its letter", () => {
		renderPage();
		const terms = glossary.reduce((n, group) => n + group.terms.length, 0);
		expect(document.querySelectorAll("dt")).toHaveLength(terms);
		expect(
			screen.getByRole("heading", { level: 2, name: "A" })
		).toHaveAttribute("id", "id-a");
		expect(screen.getAllByText("abaxial").length).toBeGreaterThan(0);
	});

	it("has a letter index linking to each group", () => {
		renderPage();
		const nav = screen.getByRole("navigation", { name: "Page navigation" });
		expect(nav.querySelectorAll("a")).toHaveLength(glossary.length);
		expect(screen.getByRole("link", { name: "B" })).toHaveAttribute(
			"href",
			"#id-b"
		);
	});

	it("marks the glossary in the help list", () => {
		renderPage();
		expect(
			screen.getByRole("link", { name: "Botanical Glossary" })
		).toHaveAttribute("aria-current", "page");
	});

	it("has no detectable accessibility violations", async () => {
		const { container } = renderPage();
		expect(await axe(container)).toHaveNoViolations();
	});
});
