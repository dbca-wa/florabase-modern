import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import { useRegionGeometry } from "@/shared/hooks/useRegionGeometry";
import {
	addRegionLayer,
	loadLeaflet,
	REGION_STYLES,
	type Leaflet,
} from "@/shared/utils/leaflet.utils";
import { useMapFeatures, useMapPoints } from "../hooks/useNames";

interface DistributionMapProps {
	nameId: number;
	/** Species and lower show one marker per specimen; higher ranks a heat map. */
	speciesOrLower: boolean;
	/** Deepest zoom allowed; closer for viewers with full specimen access. */
	maxZoom?: number;
}

/**
 * The profile's distribution map: OpenStreetMap tiles with a scale, a
 * fullscreen control and two-finger or ctrl-scroll gesture handling.
 */
export const DistributionMap = ({
	nameId,
	speciesOrLower,
	maxZoom = 9,
}: DistributionMapProps) => {
	const container = useRef<HTMLDivElement>(null);
	const [map, setMap] = useState<{ L: Leaflet; map: LeafletMap } | null>(null);
	const { data: features } = useMapFeatures(nameId, speciesOrLower);
	const { data: points } = useMapPoints(nameId, !speciesOrLower);
	const { data: ibra } = useRegionGeometry("IBRA");
	const { data: imcra } = useRegionGeometry("IMCRA");

	useEffect(() => {
		let cancelled = false;
		let created: LeafletMap | null = null;
		loadLeaflet().then((L) => {
			if (cancelled || !container.current) return;
			created = L.map(container.current, {
				zoomSnap: 0.1,
				fullscreenControl: true,
				gestureHandling: true,
			}).setView([-26.0, 133.0], 3);
			created.attributionControl.setPrefix(
				'<a href="https://leafletjs.com/">Leaflet</a>'
			);
			L.control.scale({ metric: true, imperial: false }).addTo(created);
			L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
				minZoom: 2,
				maxZoom,
				attribution:
					'Map data © <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
			}).addTo(created);
			setMap({ L, map: created });
		});
		return () => {
			cancelled = true;
			created?.remove();
			setMap(null);
		};
	}, [maxZoom]);

	useEffect(() => {
		if (!map || !ibra || !imcra) return;
		const layers = [ibra, imcra].map((regions) =>
			addRegionLayer(map.L, map.map, regions, REGION_STYLES.profile)
		);
		return () => {
			layers.forEach((layer) => layer.remove());
		};
	}, [map, ibra, imcra]);
	useEffect(() => {
		if (!map || !features || features.features.length === 0) return;
		const layer = map.L.geoJSON(features, {
			onEachFeature: (feature, marker) => {
				const id = String(feature.properties.id);
				const link = document.createElement("a");
				link.href = `/search/specimen?sheetno=${encodeURIComponent(id)}&type=all`;
				link.textContent = `PERTH ${id}`;
				marker.bindPopup(link);
			},
		}).addTo(map.map);
		map.map.fitBounds(layer.getBounds(), { padding: [50, 50] });
		return () => {
			layer.remove();
		};
	}, [map, features]);

	useEffect(() => {
		if (!map || !points || points.length === 0) return;
		let layer: { remove: () => void } | null = null;
		let cancelled = false;
		import("heatmap.js/plugins/leaflet-heatmap/leaflet-heatmap.js").then(
			({ default: HeatmapOverlay }) => {
				if (cancelled) return;
				const heatmap = new HeatmapOverlay({
					radius: 1,
					scaleRadius: true,
					minOpacity: 0.6,
					maxOpacity: 0.75,
					useLocalExtrema: false,
					blur: 1,
					valueField: "count",
					gradient: { ".6": "#6b9ccc", ".8": "#3a7abb" },
				});
				heatmap.addTo(map.map);
				const counts = points.map((point) => point.count);
				heatmap.setData({
					min: Math.min(...counts),
					max: Math.max(...counts),
					data: points,
				});
				layer = heatmap;
			}
		);
		return () => {
			cancelled = true;
			layer?.remove();
		};
	}, [map, points]);

	return (
		<div
			id="distribution-map"
			ref={container}
			className="mt-4 mb-4 h-[384px] border border-fb-secondary md:mt-0"
			role="region"
			aria-label="Distribution map"
		/>
	);
};
