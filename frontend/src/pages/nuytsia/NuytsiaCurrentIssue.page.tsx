import {
	NuytsiaLayout,
	useNuytsiaHome,
	useNuytsiaVolume,
	VolumeDetailView,
} from "@/features/nuytsia";
/** Every article in the volume of the current issue. */
const NuytsiaCurrentIssuePage = () => {
	const { data: home, isLoading: homeLoading } = useNuytsiaHome();
	const { data: detail, isLoading } = useNuytsiaVolume(
		home?.current_issue?.volume_id
	);
	return (
		<NuytsiaLayout page="current">
			{(homeLoading || isLoading) && <p>Loading…</p>}
			{!homeLoading && !isLoading && !detail && (
				<p>There were no records found for your search.</p>
			)}
			{detail && <VolumeDetailView detail={detail} />}
		</NuytsiaLayout>
	);
};
export default NuytsiaCurrentIssuePage;
