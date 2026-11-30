import { useMemo } from "react";
import {
	IssuesAccordion,
	NuytsiaHeading,
	NuytsiaLayout,
	useNuytsiaHome,
	useNuytsiaIssues,
	type VolumeIssues,
} from "@/features/nuytsia";
/** Every issue, grouped by volume with the newest volume first. */
const NuytsiaIssuesPage = () => {
	const { data: home, isLoading: homeLoading } = useNuytsiaHome();
	const {
		data: issuePage,
		isLoading,
		isError,
	} = useNuytsiaIssues({
		page_size: 1000,
	});
	const groups = useMemo<VolumeIssues[]>(() => {
		if (!home || !issuePage) return [];
		return [...home.volumes]
			.sort((a, b) => b.number - a.number)
			.map((volume) => ({
				volume,
				issues: issuePage.results
					.filter((issue) => issue.volume_id === volume.id)
					.sort((a, b) =>
						(b.published_date ?? "").localeCompare(a.published_date ?? "")
					),
			}))
			.filter((group) => group.issues.length > 0);
	}, [home, issuePage]);
	const loading = isLoading || homeLoading;
	return (
		<NuytsiaLayout page="issues">
			<NuytsiaHeading>All Issues</NuytsiaHeading>
			{loading && <p>Loading…</p>}
			{isError && <p>Issues could not be loaded right now.</p>}
			{!loading && !isError && groups.length === 0 && (
				<p>There were no records found for your search.</p>
			)}
			{groups.length > 0 && (
				<IssuesAccordion
					groups={groups}
					currentVolumeId={home?.current_issue?.volume_id ?? null}
				/>
			)}
		</NuytsiaLayout>
	);
};
export default NuytsiaIssuesPage;
