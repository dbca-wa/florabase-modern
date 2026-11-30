import { useParams } from "react-router";
import {
	NuytsiaLayout,
	useNuytsiaVolume,
	VolumeDetailView,
} from "@/features/nuytsia";
/** One volume with all of its issues and articles. */
const NuytsiaVolumeDetailPage = () => {
	const { id } = useParams();
	const { data: detail, isLoading } = useNuytsiaVolume(id);
	return (
		<NuytsiaLayout page="issues">
			{isLoading && <p>Loading…</p>}
			{!isLoading && !detail && <p>The requested volume could not be found.</p>}
			{detail && <VolumeDetailView detail={detail} />}
		</NuytsiaLayout>
	);
};
export default NuytsiaVolumeDetailPage;
