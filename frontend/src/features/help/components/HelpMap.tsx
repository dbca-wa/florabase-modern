import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import { useRegionGeometry } from "@/shared/hooks/useRegionGeometry";
import {
	addRegionLayer,
	loadLeaflet,
	REGION_STYLES,
	type Leaflet,
} from "@/shared/utils/leaflet.utils";

/** Example specimen locations shown on the maps help page. */
const EXAMPLE_POINTS: [number, number][] = [
	[-34.189476, 116.354957],
	[-34.179394, 116.360278],
	[-34.187169, 116.331911],
];

/**
 * A sample map for the maps help page: OpenStreetMap tiles, a scale, gesture
 * handling and a few example markers the view flies to.
 */
export const HelpMap = () => {
	const container = useRef<HTMLDivElement>(null);
	const [map, setMap] = useState<{ L: Leaflet; map: LeafletMap } | null>(null);
	const { data: ibra } = useRegionGeometry("IBRA");
	const { data: imcra } = useRegionGeometry("IMCRA");

	useEffect(() => {
		let cancelled = false;
		let created: LeafletMap | null = null;
		loadLeaflet().then((L) => {
			if (cancelled || !container.current) return;
			created = L.map(container.current, {
				zoomSnap: 0.1,
				gestureHandling: true,
			}).setView([-26.0, 133.0], 3);
			created.attributionControl.setPrefix(
				'<a href="https://leafletjs.com/">Leaflet</a>'
			);
			L.control.scale({ metric: true, imperial: false }).addTo(created);
			L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
				minZoom: 2,
				maxZoom: 9,
				attribution:
					'Map data © <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
			}).addTo(created);
			const markers = EXAMPLE_POINTS.map((point) =>
				L.marker(point).addTo(created as LeafletMap)
			);
			created.flyTo(markers[0].getLatLng(), 6);
			setMap({ L, map: created });
		});
		return () => {
			cancelled = true;
			created?.remove();
			setMap(null);
		};
	}, []);
	useEffect(() => {
		if (!map || !ibra || !imcra) return;
		const layers = [ibra, imcra].map((regions) =>
			addRegionLayer(map.L, map.map, regions, REGION_STYLES.help)
		);
		return () => {
			layers.forEach((layer) => layer.remove());
		};
	}, [map, ibra, imcra]);

	return (
		<div
			id="distribution-map"
			ref={container}
			className="mb-4 h-[384px] border border-fb-secondary"
			role="region"
			aria-label="Example map"
		/>
	);
};
