// Options added to Leaflet maps by the fullscreen and gesture plugins.
import "leaflet";

declare module "leaflet" {
	interface MapOptions {
		fullscreenControl?: boolean;
		gestureHandling?: boolean;
	}
}
