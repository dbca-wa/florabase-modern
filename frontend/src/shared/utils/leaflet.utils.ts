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
