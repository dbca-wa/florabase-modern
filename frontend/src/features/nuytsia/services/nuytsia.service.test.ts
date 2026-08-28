import { describe, it, expect } from "vitest";
import { nuytsiaService } from "./nuytsia.service";
import {
	nuytsiaArticles,
	nuytsiaAuthors,
	nuytsiaIssues,
} from "@/mocks/fixtures/nuytsia";

// Exercises the Nuytsia service against the shared MSW handlers wired in the
// test setup, proving each method matches the backend contract shape.
describe("nuytsiaService", () => {
	it("returns the journal home with the current issue and volumes", async () => {
		const home = await nuytsiaService.getHome();
		expect(home.current_issue).not.toBeNull();
		expect(home.volumes.length).toBeGreaterThan(0);
	});

	it("returns the current issue", async () => {
		const issue = await nuytsiaService.getCurrentIssue();
		expect(issue).not.toBeNull();
		expect(issue?.id).toBeGreaterThan(0);
	});

	it("returns a paged list of issues", async () => {
		const page = await nuytsiaService.getIssues();
		expect(page.count).toBe(nuytsiaIssues.length);
		expect(page.results.length).toBe(nuytsiaIssues.length);
	});

	it("returns an issue with its articles", async () => {
		const target = nuytsiaIssues[0];
		const detail = await nuytsiaService.getIssue(target.id);
		expect(detail.issue.id).toBe(target.id);
		expect(Array.isArray(detail.articles)).toBe(true);
		detail.articles.forEach((article) => {
			expect(article.issue_id).toBe(target.id);
		});
	});

	it("returns a single article", async () => {
		const target = nuytsiaArticles[0];
		const article = await nuytsiaService.getArticle(target.id);
		expect(article.id).toBe(target.id);
		expect(article.title).toBe(target.title);
	});

	it("rejects with a 404 for an unknown article", async () => {
		await expect(
			nuytsiaService.getArticle(999999)
		).rejects.toMatchObject({ status: 404 });
	});

	it("returns the contributing authors", async () => {
		const authors = await nuytsiaService.getAuthors();
		expect(authors.length).toBe(nuytsiaAuthors.length);
	});

	it("searches articles by term", async () => {
		const page = await nuytsiaService.searchArticles({ search: "Banksia" });
		expect(page.count).toBeGreaterThan(0);
		page.results.forEach((article) => {
			expect(
				`${article.title} ${article.abstract ?? ""}`.toLowerCase()
			).toContain("banksia");
		});
	});
});
