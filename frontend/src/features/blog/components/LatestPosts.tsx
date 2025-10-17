import { useMemo } from "react";
import { GhostResponse } from "../types";
import { Separator } from "@/shared/components/ui/separator";
import BlogPost from "./BlogPost";

const LatestPosts = () => {
	// Helper function to convert "1 Aug 2025" to ISO date
	const convertDateToISO = (dateStr: string): string => {
		const [day, month, year] = dateStr.split(" ");
		const date = new Date(`${month} ${day}, ${year}`);
		return date.toISOString();
	};

	const dummyGhostData: GhostResponse = {
		posts: [
			{
				slug: "corchorus-crozophorifolius-august-2025",
				id: "1",
				uuid: "uuid-1",
				title: "Corchorus crozophorifolius Feature", // This will be overridden for POTM
				html: "<p><i>Corchorus crozophorifolius</i> (Baill.) Burret is a much-branched, spreading to erect shrub growing to 1 m high with a floccose indumentum (covered with tufts of soft hair), usually ferruginous (rust coloured) but sometimes white in the northern part of its distribution.</p>",
				comment_id: "1",
				feature_image:
					"/images/blogposts/corchorus-crozophorifolius600-1.jpg",
				feature_image_alt: "Corchorus crozophorifolius plant",
				feature_image_caption: null,
				featured: false,
				meta_title: null,
				meta_description: null,
				created_at: convertDateToISO("1 Aug 2025"),
				updated_at: convertDateToISO("1 Aug 2025"),
				published_at: convertDateToISO("1 Aug 2025"),
				custom_excerpt:
					"Corchorus crozophorifolius (Baill.) Burret is a much-branched, spreading to erect shrub growing to 1 m high with a floccose indumentum.",
				codeinjection_head: null,
				codeinjection_foot: null,
				og_image: null,
				og_title: null,
				og_description: null,
				twitter_image: null,
				twitter_title: null,
				twitter_description: null,
				custom_template: null,
				canonical_url: null,
				authors: [
					{
						id: "author-1",
						name: "Western Australian Herbarium",
						slug: "wa-herbarium",
						profile_image: null,
						cover_image: null,
						bio: "The Western Australian Herbarium",
						website: "https://www.dbca.wa.gov.au/science/herbarium",
						location: "Perth, Western Australia",
						facebook: null,
						twitter: null,
						meta_title: null,
						meta_description: null,
						url: "/author/wa-herbarium/",
					},
				],
				tags: [
					{
						id: "potm-tag",
						name: "Plant of the Month",
						slug: "potm",
						description:
							"Monthly featured plants from the Western Australian Herbarium",
						feature_image: null,
						visibility: "public",
						meta_title: null,
						meta_description: null,
						url: "/tag/potm/",
					},
				],
				primary_author: {
					id: "author-1",
					name: "Western Australian Herbarium",
					slug: "wa-herbarium",
					profile_image: null,
					cover_image: null,
					bio: "The Western Australian Herbarium",
					website: "https://www.dbca.wa.gov.au/science/herbarium",
					location: "Perth, Western Australia",
					facebook: null,
					twitter: null,
					meta_title: null,
					meta_description: null,
					url: "/author/wa-herbarium/",
				},
				primary_tag: {
					id: "potm-tag",
					name: "Plant of the Month",
					slug: "potm",
					description:
						"Monthly featured plants from the Western Australian Herbarium",
					feature_image: null,
					visibility: "public",
					meta_title: null,
					meta_description: null,
					url: "/tag/potm/",
				},
				url: "/corchorus-crozophorifolius-august-2025/",
				excerpt:
					"Corchorus crozophorifolius (Baill.) Burret is a much-branched, spreading to erect shrub growing to 1 m high...",
			},
			{
				slug: "new-species-acacia-brachyloma-july-2025",
				id: "2",
				uuid: "uuid-2",
				title: "New Species Published",
				html: "<p>New species of <i>Acacia</i>, <i>Brachyloma</i>, <i>Conostephium</i> and <i>Drosera</i> were published today along with a summary of updates&nbsp;to Western Australia's vascular plant census&nbsp;for 2024.</p>",
				comment_id: "2",
				feature_image: "/images/blogposts/drosera-actinioides.jpg",
				feature_image_alt: "Drosera actinioides",
				feature_image_caption: null,
				featured: false,
				meta_title: null,
				meta_description: null,
				created_at: convertDateToISO("8 Jul 2025"),
				updated_at: convertDateToISO("8 Jul 2025"),
				published_at: convertDateToISO("8 Jul 2025"),
				custom_excerpt:
					"New species of Acacia, Brachyloma, Conostephium and Drosera were published today along with a summary of updates to Western Australia's vascular plant census for 2024.",
				codeinjection_head: null,
				codeinjection_foot: null,
				og_image: null,
				og_title: null,
				og_description: null,
				twitter_image: null,
				twitter_title: null,
				twitter_description: null,
				custom_template: null,
				canonical_url: null,
				authors: [
					{
						id: "author-1",
						name: "Western Australian Herbarium",
						slug: "wa-herbarium",
						profile_image: null,
						cover_image: null,
						bio: "The Western Australian Herbarium",
						website: "https://www.dbca.wa.gov.au/science/herbarium",
						location: "Perth, Western Australia",
						facebook: null,
						twitter: null,
						meta_title: null,
						meta_description: null,
						url: "/author/wa-herbarium/",
					},
				],
				tags: [
					{
						id: "nuytsia-tag",
						name: "New to Nuytsia",
						slug: "nuytsia",
						description:
							"New species and research published in Nuytsia journal",
						feature_image: null,
						visibility: "public",
						meta_title: null,
						meta_description: null,
						url: "/tag/nuytsia/",
					},
				],
				primary_author: {
					id: "author-1",
					name: "Western Australian Herbarium",
					slug: "wa-herbarium",
					profile_image: null,
					cover_image: null,
					bio: "The Western Australian Herbarium",
					website: "https://www.dbca.wa.gov.au/science/herbarium",
					location: "Perth, Western Australia",
					facebook: null,
					twitter: null,
					meta_title: null,
					meta_description: null,
					url: "/author/wa-herbarium/",
				},
				primary_tag: {
					id: "nuytsia-tag",
					name: "New to Nuytsia",
					slug: "nuytsia",
					description:
						"New species and research published in Nuytsia journal",
					feature_image: null,
					visibility: "public",
					meta_title: null,
					meta_description: null,
					url: "/tag/nuytsia/",
				},
				url: "/new-species-acacia-brachyloma-july-2025/",
				excerpt:
					"New species of Acacia, Brachyloma, Conostephium and Drosera were published today...",
			},
			{
				slug: "tribonanthes-brachypetala-july-2025",
				id: "3",
				uuid: "uuid-3",
				title: "Tribonanthes brachypetala Feature",
				html: "<p>Looks can be deceiving! That is the case with&nbsp;the Nodding&nbsp;Tiurndin&nbsp;(<i>Tribonanthes brachypetala</i>). This is a small tuberous species within the&nbsp;Haemodoraceae&nbsp;family, making it a relative&nbsp;of&nbsp;the iconic Kangaroo Paw.</p>",
				comment_id: "3",
				feature_image: "/images/blogposts/LRG_DSC05084x600-1.jpg",
				feature_image_alt: "Tribonanthes brachypetala",
				feature_image_caption: null,
				featured: false,
				meta_title: null,
				meta_description: null,
				created_at: convertDateToISO("1 Jul 2025"),
				updated_at: convertDateToISO("1 Jul 2025"),
				published_at: convertDateToISO("1 Jul 2025"),
				custom_excerpt:
					"Looks can be deceiving! That is the case with the Nodding Tiurndin (Tribonanthes brachypetala).",
				codeinjection_head: null,
				codeinjection_foot: null,
				og_image: null,
				og_title: null,
				og_description: null,
				twitter_image: null,
				twitter_title: null,
				twitter_description: null,
				custom_template: null,
				canonical_url: null,
				authors: [
					{
						id: "author-1",
						name: "Western Australian Herbarium",
						slug: "wa-herbarium",
						profile_image: null,
						cover_image: null,
						bio: "The Western Australian Herbarium",
						website: "https://www.dbca.wa.gov.au/science/herbarium",
						location: "Perth, Western Australia",
						facebook: null,
						twitter: null,
						meta_title: null,
						meta_description: null,
						url: "/author/wa-herbarium/",
					},
				],
				tags: [
					{
						id: "potm-tag",
						name: "Plant of the Month",
						slug: "potm",
						description:
							"Monthly featured plants from the Western Australian Herbarium",
						feature_image: null,
						visibility: "public",
						meta_title: null,
						meta_description: null,
						url: "/tag/potm/",
					},
				],
				primary_author: {
					id: "author-1",
					name: "Western Australian Herbarium",
					slug: "wa-herbarium",
					profile_image: null,
					cover_image: null,
					bio: "The Western Australian Herbarium",
					website: "https://www.dbca.wa.gov.au/science/herbarium",
					location: "Perth, Western Australia",
					facebook: null,
					twitter: null,
					meta_title: null,
					meta_description: null,
					url: "/author/wa-herbarium/",
				},
				primary_tag: {
					id: "potm-tag",
					name: "Plant of the Month",
					slug: "potm",
					description:
						"Monthly featured plants from the Western Australian Herbarium",
					feature_image: null,
					visibility: "public",
					meta_title: null,
					meta_description: null,
					url: "/tag/potm/",
				},
				url: "/tribonanthes-brachypetala-july-2025/",
				excerpt:
					"Looks can be deceiving! That is the case with the Nodding Tiurndin...",
			},
			{
				slug: "wurmbea-drummondii-june-2025",
				id: "4",
				uuid: "uuid-4",
				title: "Wurmbea drummondii Feature",
				html: "<p>Sometimes tiny plants need time to shine in the spotlight! One such minuscule flower that can be found flowering in June is the York Gum Nancy (<i>Wurmbea drummondii</i>).</p>",
				comment_id: "4",
				feature_image: "/images/blogposts/wurmbea-drummondii.jpg",
				feature_image_alt: "Wurmbea drummondii",
				feature_image_caption: null,
				featured: false,
				meta_title: null,
				meta_description: null,
				created_at: convertDateToISO("1 Jun 2025"),
				updated_at: convertDateToISO("1 Jun 2025"),
				published_at: convertDateToISO("1 Jun 2025"),
				custom_excerpt:
					"Sometimes tiny plants need time to shine in the spotlight! One such minuscule flower that can be found flowering in June is the York Gum Nancy (Wurmbea drummondii).",
				codeinjection_head: null,
				codeinjection_foot: null,
				og_image: null,
				og_title: null,
				og_description: null,
				twitter_image: null,
				twitter_title: null,
				twitter_description: null,
				custom_template: null,
				canonical_url: null,
				authors: [
					{
						id: "author-1",
						name: "Western Australian Herbarium",
						slug: "wa-herbarium",
						profile_image: null,
						cover_image: null,
						bio: "The Western Australian Herbarium",
						website: "https://www.dbca.wa.gov.au/science/herbarium",
						location: "Perth, Western Australia",
						facebook: null,
						twitter: null,
						meta_title: null,
						meta_description: null,
						url: "/author/wa-herbarium/",
					},
				],
				tags: [
					{
						id: "potm-tag",
						name: "Plant of the Month",
						slug: "potm",
						description:
							"Monthly featured plants from the Western Australian Herbarium",
						feature_image: null,
						visibility: "public",
						meta_title: null,
						meta_description: null,
						url: "/tag/potm/",
					},
				],
				primary_author: {
					id: "author-1",
					name: "Western Australian Herbarium",
					slug: "wa-herbarium",
					profile_image: null,
					cover_image: null,
					bio: "The Western Australian Herbarium",
					website: "https://www.dbca.wa.gov.au/science/herbarium",
					location: "Perth, Western Australia",
					facebook: null,
					twitter: null,
					meta_title: null,
					meta_description: null,
					url: "/author/wa-herbarium/",
				},
				primary_tag: {
					id: "potm-tag",
					name: "Plant of the Month",
					slug: "potm",
					description:
						"Monthly featured plants from the Western Australian Herbarium",
					feature_image: null,
					visibility: "public",
					meta_title: null,
					meta_description: null,
					url: "/tag/potm/",
				},
				url: "/wurmbea-drummondii-june-2025/",
				excerpt:
					"Sometimes tiny plants need time to shine in the spotlight! One such minuscule flower...",
			},
			{
				slug: "samolus-goodenia-may-2025",
				id: "5",
				uuid: "uuid-5",
				title: "New Samolus and Goodenia Research",
				html: "<p>An intricately branched <i>Samolus</i> discovered during surveys of Fortescue Marsh and a novel&nbsp;<i>Goodenia</i> from arid WA and the NT are amongst the research published today in&nbsp;<i>Nuytsia</i>.</p>",
				comment_id: "5",
				feature_image: "/images/blogposts/1036.jpg",
				feature_image_alt: "Samolus species",
				feature_image_caption: null,
				featured: false,
				meta_title: null,
				meta_description: null,
				created_at: convertDateToISO("16 May 2025"),
				updated_at: convertDateToISO("16 May 2025"),
				published_at: convertDateToISO("16 May 2025"),
				custom_excerpt:
					"An intricately branched Samolus discovered during surveys of Fortescue Marsh and a novel Goodenia from arid WA and the NT are amongst the research published today in Nuytsia.",
				codeinjection_head: null,
				codeinjection_foot: null,
				og_image: null,
				og_title: null,
				og_description: null,
				twitter_image: null,
				twitter_title: null,
				twitter_description: null,
				custom_template: null,
				canonical_url: null,
				authors: [
					{
						id: "author-1",
						name: "Western Australian Herbarium",
						slug: "wa-herbarium",
						profile_image: null,
						cover_image: null,
						bio: "The Western Australian Herbarium",
						website: "https://www.dbca.wa.gov.au/science/herbarium",
						location: "Perth, Western Australia",
						facebook: null,
						twitter: null,
						meta_title: null,
						meta_description: null,
						url: "/author/wa-herbarium/",
					},
				],
				tags: [
					{
						id: "nuytsia-tag",
						name: "New to Nuytsia",
						slug: "nuytsia",
						description:
							"New species and research published in Nuytsia journal",
						feature_image: null,
						visibility: "public",
						meta_title: null,
						meta_description: null,
						url: "/tag/nuytsia/",
					},
				],
				primary_author: {
					id: "author-1",
					name: "Western Australian Herbarium",
					slug: "wa-herbarium",
					profile_image: null,
					cover_image: null,
					bio: "The Western Australian Herbarium",
					website: "https://www.dbca.wa.gov.au/science/herbarium",
					location: "Perth, Western Australia",
					facebook: null,
					twitter: null,
					meta_title: null,
					meta_description: null,
					url: "/author/wa-herbarium/",
				},
				primary_tag: {
					id: "nuytsia-tag",
					name: "New to Nuytsia",
					slug: "nuytsia",
					description:
						"New species and research published in Nuytsia journal",
					feature_image: null,
					visibility: "public",
					meta_title: null,
					meta_description: null,
					url: "/tag/nuytsia/",
				},
				url: "/samolus-goodenia-may-2025/",
				excerpt:
					"An intricately branched Samolus discovered during surveys of Fortescue Marsh...",
			},
		],
	};

	const sortedPosts = useMemo(() => {
		// Should already be sorted by published_at but just in case
		return [...dummyGhostData.posts].sort((a, b) => {
			const dateA = new Date(a.published_at).getTime();
			const dateB = new Date(b.published_at).getTime();
			return dateB - dateA; // Newest first
		});
	}, [dummyGhostData.posts]);

	return (
		<div>
			<div className="pb-12 pt-8">
				<Separator />
			</div>

			<div className="!flex !flex-col !gap-4">
				{sortedPosts.map((post) => (
					<BlogPost key={post.id} post={post} />
				))}
			</div>
		</div>
	);
};

export default LatestPosts;
