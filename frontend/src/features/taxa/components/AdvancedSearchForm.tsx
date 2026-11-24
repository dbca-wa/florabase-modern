import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { cn } from "@/shared/utils";
import { useAreas } from "../hooks/useNames";
import {
	advancedSearchDefaults,
	type AdvancedSearchOutput,
} from "../schemas/search.schema";
import {
	CONSERVATION_CODE_OPTIONS,
	FLOWER_COLOUR_OPTIONS,
	FLOWERING_TIME_OPTIONS,
	HABIT_OPTIONS,
	HABITAT_OPTIONS,
	INFORMAL_OPTIONS,
	ORIGIN_OPTIONS,
	SUPRA_CODE_OPTIONS,
	YES_NO_OPTIONS,
} from "../utils/search.constants";
import { FeatureSelect } from "./FeatureSelect";
import {
	CheckItem,
	Legend,
	Row,
	SM_10,
	SM_2,
	SelectField,
	TextField,
} from "./form-controls";

interface AdvancedSearchFormProps {
	values: AdvancedSearchOutput;
	/** True when the values came from an accepted submission. */
	valid: boolean;
}

/** The advanced name search form; submitting it shows the matching names. */
export const AdvancedSearchForm = ({
	values,
	valid,
}: AdvancedSearchFormProps) => {
	const navigate = useNavigate();
	const { data: areas = [] } = useAreas();
	const [current, setCurrent] = useState(values);
	const [features, setFeatures] = useState(values.f);
	const [formKey, setFormKey] = useState(0);
	const field = (id: string, label: string, width: string, title?: string) => ({
		id,
		label,
		width,
		title,
		valid,
		defaultValue: String(current[id as keyof AdvancedSearchOutput] ?? ""),
	});
	const onSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const params = new URLSearchParams();
		new FormData(event.currentTarget).forEach((value, key) => {
			if (typeof value === "string" && value.trim() !== "") {
				params.append(key, value.trim());
			}
		});
		navigate(`/search/advanced?${params.toString()}`);
	};
	const clear = () => {
		setCurrent(advancedSearchDefaults);
		setFeatures([]);
		setFormKey((key) => key + 1);
	};
	return (
		<form
			id="search"
			key={formKey}
			action="/search/advanced"
			method="get"
			onSubmit={onSubmit}
			onReset={() => {
				setFeatures(values.f);
				setCurrent(values);
			}}
		>
			<fieldset className="mb-4 min-w-0 p-0">
				<Legend>Name</Legend>
				<Row className="clear-left mt-0">
					<SelectField
						{...field(
							"scode",
							"Supra Code",
							"sm:w-1/2 md:w-1/4",
							"Finds any name with this text in the higher taxon code"
						)}
						options={SUPRA_CODE_OPTIONS}
					/>
					<TextField
						{...field(
							"family",
							"Family",
							"sm:w-1/2 md:w-1/4",
							"Finds any name with this value in the taxon’s family name"
						)}
					/>
					<TextField
						{...field(
							"genus",
							"Genus",
							"sm:w-1/2 md:w-1/4",
							"Finds any name with this value in the taxon’s generic name"
						)}
					/>
					<TextField
						{...field(
							"species",
							"Species",
							"sm:w-1/2 md:w-1/4",
							"Finds any name with this value in the taxon’s specific epithet"
						)}
					/>
					<TextField
						{...field(
							"infrasp",
							"Infraspecies",
							"sm:w-1/2 md:w-1/3",
							"Finds any name with this value in the taxon’s infraspecific epithet"
						)}
					/>
					<TextField
						{...field(
							"author",
							"Author",
							"sm:w-1/2 md:w-1/3",
							"Finds any name with this value in the taxon’s author"
						)}
					/>
					<TextField
						{...field(
							"common",
							"Common Name",
							"md:w-1/3",
							"Finds any name with this value in the taxon’s preferred English common name"
						)}
					/>
				</Row>
			</fieldset>
			<fieldset className="mb-4 min-w-0 p-0">
				<Legend>Status</Legend>
				<fieldset className="clear-left -mx-1 flex min-w-0 flex-wrap p-0">
					<legend
						className={cn(
							"float-left mt-2 w-full shrink-0 px-1 pb-[calc(0.375rem+1px)] leading-normal",
							SM_2
						)}
					>
						Origin
					</legend>
					<div className={cn("mt-2 w-full shrink-0 px-1", SM_10)}>
						{ORIGIN_OPTIONS.map((option, index) => (
							<CheckItem
								key={option.value}
								id={`origin${index + 1}`}
								name="origin[]"
								type="checkbox"
								value={option.value}
								checked={current.origin.some((o) => o === option.value)}
								valid={valid}
							>
								{option.label}
							</CheckItem>
						))}
					</div>
				</fieldset>
				<Row>
					<SelectField
						{...field(
							"conscode",
							"Conservation Code",
							"sm:w-1/2 md:w-1/3",
							"Finds any name with this conservation code"
						)}
						options={CONSERVATION_CODE_OPTIONS}
					/>
					<SelectField
						{...field(
							"current",
							"Current",
							"sm:w-1/2 md:w-1/3",
							"Finds any name with this currency status (according to the Western Australian Herbarium)"
						)}
						options={YES_NO_OPTIONS}
					/>
					<SelectField
						{...field(
							"ms",
							"Informal",
							"sm:w-1/2 md:w-1/3",
							"Finds any name with this informal name status"
						)}
						options={INFORMAL_OPTIONS}
					/>
					<TextField
						{...field(
							"id",
							"NameId",
							"sm:w-1/2 md:w-1/2",
							"Finds the name with this unique number"
						)}
						type="number"
					/>
					<TextField
						{...field(
							"reference",
							"Name Reference",
							"md:w-1/2",
							"Finds any name with this value in its literature reference"
						)}
					/>
				</Row>
			</fieldset>
			<fieldset className="mb-4 min-w-0 p-0">
				<Legend>Descriptive Information</Legend>
				<Row className="clear-left mt-0">
					<SelectField
						{...field(
							"photo",
							"Photo",
							"sm:w-1/2 md:w-1/3",
							"Finds any name that has been linked to a photo"
						)}
						options={YES_NO_OPTIONS}
					/>
					<SelectField
						{...field(
							"colour",
							"Flower Colour",
							"sm:w-1/2 md:w-1/3",
							"Finds any name with this colour as one of its documented flower colours"
						)}
						options={FLOWER_COLOUR_OPTIONS}
					/>
					<SelectField
						{...field("fltime", "Flowering Time", "sm:w-1/2 md:w-1/3")}
						options={FLOWERING_TIME_OPTIONS}
					/>
					<SelectField
						{...field(
							"habitat",
							"Habitat",
							"sm:w-1/2 md:w-1/3",
							"Finds any taxon known to occur in this habitat"
						)}
						options={HABITAT_OPTIONS}
					/>
					<SelectField
						{...field(
							"habit",
							"Habit",
							"sm:w-1/2 md:w-1/3",
							"Finds any taxon known to grow with this habit"
						)}
						options={HABIT_OPTIONS}
					/>
					<TextField
						{...field(
							"soiltype",
							"Soil Type",
							"sm:w-1/2 md:w-1/3",
							"Finds any taxon known to grow in this type of soil"
						)}
					/>
				</Row>
			</fieldset>
			<fieldset className="mb-4 min-w-0 p-0">
				<Legend>Distribution</Legend>
				<Row className="clear-left mt-0 mb-2">
					<div
						className={cn(
							"mt-2 w-full flex-none px-1 pt-[calc(0.375rem+1px)] pb-[calc(0.375rem+1px)] leading-normal",
							SM_2
						)}
					>
						<label htmlFor="f" className="m-0">
							Features
						</label>
					</div>
					<div className={cn("mt-2 w-full flex-none px-1", SM_10)}>
						<FeatureSelect
							id="f"
							options={areas}
							value={features}
							onChange={setFeatures}
							describedBy="f-help"
							valid={valid}
						/>
						<div id="f-help" className="mt-1 text-sm text-fb-muted">
							Scroll or start typing to select up to four areas of interest.
						</div>
					</div>
				</Row>
				<fieldset className="-mx-1 -mt-2 flex min-w-0 flex-wrap p-0">
					<legend
						className={cn(
							"float-left mt-2 w-full shrink-0 px-1 pb-[calc(0.375rem+1px)] leading-normal",
							SM_2
						)}
					>
						Operation
					</legend>
					<div className={cn("mt-2 w-full shrink-0 px-1", SM_10)}>
						<CheckItem
							id="op1"
							name="op"
							type="radio"
							value="intersect"
							checked={current.op === "intersect"}
							valid={valid}
							describedBy="op-help"
							label="Intersection"
						>
							<img
								src="/images/intersection.svg"
								title="Find taxa that occur in the intersection of the chosen areas"
								alt="Intersection graphic"
								height={24}
								className="inline h-6 w-auto"
							/>
						</CheckItem>
						<CheckItem
							id="op2"
							name="op"
							type="radio"
							value="union"
							checked={current.op === "union"}
							valid={valid}
							describedBy="op-help"
							label="Union"
						>
							<img
								src="/images/union.svg"
								title="Find taxa that occur in the union of the chosen areas"
								alt="Union graphic"
								height={24}
								className="inline h-6 w-auto"
							/>
						</CheckItem>
						<div id="op-help" className="mt-1 text-sm text-fb-muted">
							Find taxa known to occur in all (intersection) or any (union) of
							the selected areas.
						</div>
					</div>
				</fieldset>
			</fieldset>
			<fieldset className="mb-4 min-w-0 p-0">
				<Row>
					<div className="mt-2 w-full flex-none px-1 sm:w-3/4">
						<button type="submit" className={fbButton("primary")}>
							Search
						</button>{" "}
						<button type="reset" className={fbButton("secondary")}>
							Reset
						</button>{" "}
						<button
							type="button"
							className={fbButton("secondary")}
							onClick={clear}
						>
							Clear
						</button>
					</div>
				</Row>
			</fieldset>
		</form>
	);
};
