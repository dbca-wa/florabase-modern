import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-fullscreen/dist/leaflet.fullscreen.css";
import "leaflet-gesture-handling/dist/leaflet-gesture-handling.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useMapFeatures, useMapPoints } from "../hooks/useNames";

type Leaflet = typeof import("leaflet");

/**
 * Loads Leaflet and the fullscreen and gesture plugins. The plugins extend
 * the global L, so it is set before they load.
 */
const loadLeaflet = async (): Promise<Leaflet> => {
	const L = (await import("leaflet")).default;
	(window as unknown as { L: Leaflet }).L = L;
	await import("leaflet-fullscreen");
	await import("leaflet-gesture-handling");
	// Bundled marker images have full URLs, so no image path is prefixed.
	L.Icon.Default.imagePath = "";
	L.Icon.Default.mergeOptions({
		iconUrl: markerIcon,
		iconRetinaUrl: markerIcon2x,
		shadowUrl: markerShadow,
	});
	return L;
};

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
