import { useParams } from "react-router";
import { CensusName, useNamePhotos } from "@/features/taxa";
import { NothingFound } from "@/shared/components/feedback/NothingFound";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { mediaUrl } from "@/shared/utils";

/** The photographs of a taxon at full size. */
const BrowseImage = () => {
	const { id } = useParams<{ id: string }>();
	const { data, isPending, isError } = useNamePhotos(id);
	if (isError || (data && data.photos.length === 0)) return <NothingFound />;
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle
						subtitle={data ? <CensusName name={data.name} /> : undefined}
					>
						Photograph
					</PageTitle>
				</Preamble>
			}
		>
			{isPending && <p className="text-fb-muted">Loading photographs…</p>}
			{data?.photos.map((photo) => (
				<figure key={photo.id} className="mb-4">
					<img
						className="inline max-w-none"
						src={mediaUrl(photo.url)}
						alt={`Photograph of ${data.name.full_name}`}
					/>
				</figure>
			))}
		</PageLayout>
	);
};

export default BrowseImage;
