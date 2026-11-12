import { observer } from "mobx-react-lite";
import { useParams } from "react-router";
import { useAuthStore } from "@/app/providers/store.provider";
import {
	ProfileBreadcrumb,
	ProfileTitle,
	TaxonProfileView,
	useTaxonProfile,
} from "@/features/taxa";
import { NothingFound } from "@/shared/components/feedback/NothingFound";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** A taxon profile: name details, description, map, photos and notes. */
const BrowseProfile = observer(function BrowseProfile() {
	const { id } = useParams<{ id: string }>();
	const { data: profile, isPending, isError } = useTaxonProfile(id);
	const authStore = useAuthStore();
	if (isError) return <NothingFound />;
	if (isPending) {
		return (
			<PageLayout>
				<p className="text-fb-muted">Loading profile…</p>
			</PageLayout>
		);
	}
	return (
		<PageLayout
			preamble={
				<Preamble>
					<ProfileBreadcrumb profile={profile} />
					<PageTitle subtitle={profile.name.vernacular_name ?? undefined}>
						<ProfileTitle profile={profile} />
					</PageTitle>
				</Preamble>
			}
		>
			<TaxonProfileView
				profile={profile}
				maxZoom={authStore.canViewFullSpecimen ? 11 : 9}
			/>
		</PageLayout>
	);
});

export default BrowseProfile;
