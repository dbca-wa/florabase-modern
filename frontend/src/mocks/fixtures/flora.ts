import type { InFocusPost, FloraStatistics } from "@/shared/types";

export const inFocusPosts: InFocusPost[] = [
	{
		id: 1,
		title: "Wildflowers of the Wheatbelt",
		subtitle: "Spring blooms across the region",
		excerpt:
			"The spectacular wildflower displays that make Western Australia famous around the world.",
		body: "Each spring the Wheatbelt bursts into colour...",
		feature_image: null,
		published_date: "2024-09-01",
	},
	{
		id: 2,
		title: "Carnivorous plants of the south-west",
		subtitle: "Sundews and bladderworts",
		excerpt:
			"A look at the diverse carnivorous flora found in the south-west botanical province.",
		body: "The south-west is a global hotspot for carnivorous plants...",
		feature_image: null,
		published_date: "2024-08-01",
	},
];

export const floraStatistics: FloraStatistics = {
	total_names: 52000,
	current_names: 13000,
	families: 220,
	genera: 1800,
	species: 11500,
	naturalised: 1300,
	conservation_taxa: 3000,
};
