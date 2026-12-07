import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import { loadLeaflet } from "@/shared/utils/leaflet.utils";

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
		});
		return () => {
			cancelled = true;
			created?.remove();
		};
	}, []);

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
