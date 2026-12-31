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
		expect(page.results.length).toBe(page.page_size);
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

	it("lists one ORCID entry per author on every article", () => {
		for (const article of nuytsiaArticles) {
			expect(article.author_orcids).toHaveLength(article.authors.length);
		}
		expect(nuytsiaAuthors.some((author) => author.orcid)).toBe(true);
	});
	it("returns a single article", async () => {
		const target = nuytsiaArticles[0];
		const detail = await nuytsiaService.getArticle(target.id);
		expect(detail.article.id).toBe(target.id);
		expect(detail.article.title).toBe(target.title);
		expect(detail.issue.id).toBe(target.issue_id);
		expect(detail.volume.id).toBe(detail.issue.volume_id);
	});
	it("returns a volume with its issues and articles", async () => {
		const detail = await nuytsiaService.getVolume(1001);
		expect(detail.volume.number).toBe(1);
		expect(detail.issues.length).toBeGreaterThan(0);
		detail.issues.forEach(({ issue }) => {
			expect(issue.volume_id).toBe(1001);
		});
	});
	it("searches by title, author part and year", async () => {
		const byTitle = await nuytsiaService.searchArticles({
			title: "Grevillea",
		});
		expect(byTitle.count).toBeGreaterThan(0);
		const byYear = await nuytsiaService.searchArticles({ year: 1974 });
		byYear.results.forEach((article) => {
			expect(article.published_date?.startsWith("1974")).toBe(true);
		});
		const byPart = await nuytsiaService.searchArticles({ part: "1-2" });
		byPart.results.forEach((article) => {
			expect(article.part).toBe("1&2");
		});
	});

	it("rejects with a 404 for an unknown article", async () => {
		await expect(nuytsiaService.getArticle(999999)).rejects.toMatchObject({
			status: 404,
		});
	});

	it("returns the contributing authors", async () => {
		const authors = await nuytsiaService.getAuthors();
		expect(authors.length).toBe(nuytsiaAuthors.length);
	});

	it("searches articles by term", async () => {
		const page = await nuytsiaService.searchArticles({ search: "Acacia" });
		expect(page.count).toBeGreaterThan(0);
		page.results.forEach((article) => {
			expect(
				`${article.title} ${article.abstract ?? ""}`.toLowerCase()
			).toContain("acacia");
		});
	});
});
