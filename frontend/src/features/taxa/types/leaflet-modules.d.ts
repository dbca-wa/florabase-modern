// Leaflet plugins that ship without type declarations.

declare module "leaflet-fullscreen";

declare module "heatmap.js/plugins/leaflet-heatmap/leaflet-heatmap.js" {
	import type { Layer } from "leaflet";

	interface HeatmapConfig {
		radius: number;
		scaleRadius: boolean;
		minOpacity: number;
		maxOpacity: number;
		useLocalExtrema: boolean;
		blur: number;
		valueField: string;
		latField?: string;
		lngField?: string;
		gradient: Record<string, string>;
	}

	interface HeatmapData<T> {
		min: number;
		max: number;
		data: T[];
	}

	class HeatmapOverlay<T = object> extends Layer {
		constructor(config: HeatmapConfig);
		setData(data: HeatmapData<T>): void;
	}

	export default HeatmapOverlay;
}
