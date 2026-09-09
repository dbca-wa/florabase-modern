import type {
	NuytsiaVolume,
	NuytsiaIssue,
	NuytsiaArticle,
	NuytsiaAuthor,
} from "@/shared/types";

export const nuytsiaVolumes: NuytsiaVolume[] = [
	{ id: 1, number: 33, year: 2022 },
	{ id: 2, number: 34, year: 2023 },
];

export const nuytsiaIssues: NuytsiaIssue[] = [
	{ id: 1, volume_id: 1, number: 1, published_date: "2022-06-30" },
	{ id: 2, volume_id: 2, number: 1, published_date: "2023-05-15" },
];

export const nuytsiaArticles: NuytsiaArticle[] = [
	{
		id: 1,
		issue_id: 2,
		title:
			"A revision of the genus Verticordia in south-west Western Australia",
		authors: ["A. Botanist", "B. Taxonomist"],
		page_start: 1,
		page_end: 28,
		abstract: "A taxonomic revision recognising several new species.",
		pdf_url: null,
	},
	{
		id: 2,
		issue_id: 1,
		title: "New combinations in Banksia",
		authors: ["C. Researcher"],
		page_start: 45,
		page_end: 60,
		abstract: "Nomenclatural updates following recent phylogenetic work.",
		pdf_url: null,
	},
];

export const nuytsiaAuthors: NuytsiaAuthor[] = [
	{ id: 1, name: "A. Botanist", article_count: 1 },
	{ id: 2, name: "B. Taxonomist", article_count: 1 },
	{ id: 3, name: "C. Researcher", article_count: 1 },
];
