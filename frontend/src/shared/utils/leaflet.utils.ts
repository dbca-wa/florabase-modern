import type { RegionCollection } from "@/shared/types";
import "leaflet/dist/leaflet.css";
import "leaflet-fullscreen/dist/leaflet.fullscreen.css";
import "leaflet-gesture-handling/dist/leaflet-gesture-handling.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

export type Leaflet = typeof import("leaflet");

/**
 * Loads Leaflet and the fullscreen and gesture plugins. The plugins extend
 * the global L, so it is set before they load.
 */
export const loadLeaflet = async (): Promise<Leaflet> => {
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

/** Outline styles for the bioregion layers, as drawn by the original maps. */
export const REGION_STYLES = {
	profile: {
		fillColor: "transparent",
		weight: 1,
		opacity: 0.3333,
		color: "#6c757d",
		dashArray: "5,1,3",
	},
	help: {
		fillColor: "#fdfffc",
		weight: 1,
		opacity: 1,
		color: "#adb5bd",
		dashArray: "5,1,3",
		fillOpacity: 0.3,
	},
} as const;

/**
 * Draws bioregion outlines on a map. Layers are non-interactive so clicks
 * reach the specimen markers beneath.
 */
export const addRegionLayer = (
	L: Leaflet,
	map: import("leaflet").Map,
	regions: RegionCollection,
	style: import("leaflet").PathOptions
) =>
	L.geoJSON(regions as unknown as GeoJSON.FeatureCollection, {
		style,
		interactive: false,
	}).addTo(map);
