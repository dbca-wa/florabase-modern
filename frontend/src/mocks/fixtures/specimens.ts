import type {
	Specimen,
	Description,
	Distribution,
} from "@/shared/types";

export const specimens: Specimen[] = [
	{
		id: 101,
		name_id: 1,
		name: "Acacia acuminata Benth.",
		collector: "J. Smith",
		collector_number: "1234",
		gathering_date: "1998-09-14",
		locality: "Near York, WA",
		latitude: -31.89,
		longitude: 116.77,
		sensitivity: "public",
		type_status: null,
		project_code: null,
	},
	{
		id: 102,
		name_id: 5,
		name: "Verticordia grandis J.L.Drumm.",
		collector: "A. Botanist",
		collector_number: "5678",
		gathering_date: "2005-10-02",
		locality: "Restricted - threatened taxon",
		latitude: -30.12,
		longitude: 115.34,
		sensitivity: "restricted",
		type_status: "Holotype",
		project_code: "SW-01",
	},
];

export const descriptions: Description[] = [
	{
		name_id: 1,
		habit: "Shrub or tree",
		habitat: "Woodland, laterite",
		height: "3-8 m",
		flower_colour: "Yellow",
		phenology: "Aug-Oct",
		soil_type: "Loam, clay",
		body: "A hardy wattle known for the raspberry-jam scent of freshly cut wood.",
	},
];

export const distributions: Distribution[] = [
	{ name_id: 1, area_code: "AW", area_name: "Avon Wheatbelt" },
	{ name_id: 1, area_code: "JF", area_name: "Jarrah Forest" },
	{ name_id: 5, area_code: "GS", area_name: "Geraldton Sandplains" },
];
