import { useParams } from "react-router";
import { InFocusTags, LatestPosts } from "@/features/flora";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** In Focus: every post, or the posts with one tag, beside the tag list. */
const FloraInFocusPage = () => {
	const { tag } = useParams();

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>In Focus</PageTitle>
				</Preamble>
			}
			mainClassName="lg:w-9/12 lg:flex-none"
			sidebar={
				<div className="w-full px-3 lg:w-3/12">
					<InFocusTags activeTag={tag} />
				</div>
			}
		>
			<LatestPosts params={tag ? { tag } : undefined} />
		</PageLayout>
	);
};

export default FloraInFocusPage;
