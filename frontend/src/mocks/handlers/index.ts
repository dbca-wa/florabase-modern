import { namesHandlers } from "./names.handlers";
import { specimensHandlers } from "./specimens.handlers";
import { nuytsiaHandlers } from "./nuytsia.handlers";
import { floraHandlers } from "./flora.handlers";
import { authHandlers } from "./auth.handlers";
import { miscHandlers } from "./misc.handlers";
import { siteHandlers } from "./site.handlers";
import { mapsHandlers } from "./maps.handlers";

export const handlers = [
	...authHandlers,
	...namesHandlers,
	...specimensHandlers,
	...nuytsiaHandlers,
	...floraHandlers,
	...miscHandlers,
	...siteHandlers,
	...mapsHandlers,
];

export { setMockUser } from "./auth.handlers";
