import type { FormEvent } from "react";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { cn } from "@/shared/utils";
/** The values of the search form, keyed by the field names used in the address. */
export type SearchValues = Record<
	"authors" | "title" | "abstract" | "published_on" | "volume" | "part",
	string
>;
const PARTS = ["1", "1-2", "2", "3", "4", "5", "6"];
const LABEL =
	"pointer-events-none absolute top-0 left-0 h-full max-w-full origin-top-left truncate border border-transparent px-3 py-4 text-[rgba(33,37,41,0.65)] transition-[opacity,transform] duration-100 ease-in-out";
const FLOATED =
	"opacity-65 [transform:scale(0.85)_translateY(-0.5rem)_translateX(0.15rem)]";
const FLOATS_WHEN_USED =
	"peer-focus:opacity-65 peer-focus:[transform:scale(0.85)_translateY(-0.5rem)_translateX(0.15rem)] peer-[:not(:placeholder-shown)]:opacity-65 peer-[:not(:placeholder-shown)]:[transform:scale(0.85)_translateY(-0.5rem)_translateX(0.15rem)]";
interface FieldProps {
	id: keyof SearchValues;
	label: string;
	title: string;
	value: string;
	valid: boolean;
}
const TextField = ({
	id,
	label,
	title,
	value,
	valid,
	type = "text",
}: FieldProps & { type?: "text" | "number" }) => (
	<div className="relative mb-4">
		<input
			type={type}
			id={id}
			name={id}
			defaultValue={value}
			title={title}
			placeholder=" "
			maxLength={type === "text" ? 255 : undefined}
			{...(id === "volume" ? { min: 1, step: 1 } : {})}
			className={cn(
				"fb-input peer h-[calc(3.5rem+2px)] pt-[1.625rem] pb-[0.625rem]",
				valid && "is-valid"
			)}
		/>
		<label htmlFor={id} className={cn(LABEL, FLOATS_WHEN_USED)}>
			{label}
		</label>
	</div>
);
/** The journal search form; submitting it runs the search through the page address. */
export const SearchForm = ({
	values,
	searched,
	onSearch,
}: {
	values: SearchValues;
	searched: boolean;
	onSearch: (values: SearchValues) => void;
}) => {
	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const read = (key: keyof SearchValues) =>
			String(data.get(key) ?? "").trim();
		onSearch({
			authors: read("authors"),
			title: read("title"),
			abstract: read("abstract"),
			published_on: read("published_on"),
			volume: read("volume"),
			part: read("part"),
		});
	};
	return (
		<form onSubmit={handleSubmit}>
			<div className="-mx-1 -mt-1 flex flex-wrap">
				{(
					[
						{
							id: "authors",
							label: "Author(s)",
							title:
								"Finds any article with an author whose name contains this value.",
						},
						{
							id: "title",
							label: "Title",
							title: "Finds any article with a title containing this text.",
						},
						{
							id: "abstract",
							label: "Abstract",
							title:
								"Finds any article with an abstract containing this text. Abstracts exist only for volume 15 number 1 onwards.",
						},
						{
							id: "published_on",
							label: "Date",
							type: "number",
							title:
								"Finds any article published in this year. Note that Nuytsia was first published in 1970.",
						},
						{
							id: "volume",
							label: "Volume",
							type: "number",
							title: "Finds any article with this volume number.",
						},
					] as const
				).map((field) => (
					<div
						key={field.id}
						className="mt-1 w-full px-1 md:w-1/2 lg:w-1/4 2xl:w-1/6"
					>
						<TextField
							{...field}
							type={"type" in field ? field.type : "text"}
							value={values[field.id]}
							valid={searched}
						/>
					</div>
				))}
				<div className="mt-1 w-full px-1 md:w-1/2 lg:w-1/4 2xl:w-1/6">
					<div className="relative mb-4">
						<select
							id="part"
							name="part"
							defaultValue={values.part}
							title='Finds any article with the given part number. There are usually only 3 per volume. However up to 6 were published in volumes 1 and 2, volume 14 had a part "1&2" and there were no parts (only volumes) published for volumes 17 and 18.'
							className={cn(
								"fb-select h-[calc(3.5rem+2px)] pt-[1.625rem] pb-[0.625rem]",
								searched && "is-valid"
							)}
						>
							<option value=""></option>
							{PARTS.map((part) => (
								<option key={part} value={part}>
									{part === "1-2" ? "1&2" : part}
								</option>
							))}
						</select>
						<label htmlFor="part" className={cn(LABEL, FLOATED)}>
							Part
						</label>
					</div>
				</div>
			</div>
			<button type="submit" className={fbButton("primary", "md", "mt-4")}>
				Search
			</button>
		</form>
	);
};
