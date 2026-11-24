import type { ReactNode } from "react";
import { cn } from "@/shared/utils";
import type { SearchOption } from "../utils/search.constants";

export const Row = ({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) => (
	<div className={cn("-mx-1 -mt-2 flex flex-wrap", className)}>{children}</div>
);

export const Col = ({
	width,
	children,
}: {
	width: string;
	children: ReactNode;
}) => <div className={cn("mt-2 w-full flex-none px-1", width)}>{children}</div>;

export const Legend = ({ children }: { children: ReactNode }) => (
	<legend className="float-left mb-2 w-full p-0 text-[calc(1.275rem+0.3vw)] leading-normal xl:text-2xl">
		{children}
	</legend>
);

export const Label = ({
	htmlFor,
	children,
}: {
	htmlFor: string;
	children: string;
}) => (
	<label htmlFor={htmlFor} className="mb-2 inline-block">
		{children}
	</label>
);

export interface FieldProps {
	id: string;
	label: string;
	width: string;
	title?: string;
	valid: boolean;
	defaultValue: string;
}

export const TextField = ({
	id,
	label,
	width,
	title,
	valid,
	defaultValue,
	type = "text",
}: FieldProps & { type?: "text" | "number" }) => (
	<Col width={width}>
		<Label htmlFor={id}>{label}</Label>
		<input
			type={type}
			id={id}
			name={id}
			defaultValue={defaultValue}
			title={title}
			{...(type === "number" ? { min: 1, max: 100000, step: 1 } : {})}
			className={cn("fb-input", valid && "is-valid")}
		/>
	</Col>
);

export const SelectField = ({
	id,
	label,
	width,
	title,
	valid,
	defaultValue,
	options,
	blank = true,
}: FieldProps & { options: SearchOption[]; blank?: boolean }) => (
	<Col width={width}>
		<Label htmlFor={id}>{label}</Label>
		<select
			id={id}
			name={id}
			defaultValue={defaultValue}
			title={title}
			className={cn("fb-select", valid && "is-valid")}
		>
			{blank && <option value=""></option>}
			{options.map((option, index) => (
				<option key={`${option.value}-${index}`} value={option.value}>
					{option.label}
				</option>
			))}
		</select>
	</Col>
);

export const CheckItem = ({
	id,
	name,
	type,
	value,
	checked,
	valid,
	describedBy,
	label,
	children,
}: {
	id: string;
	name: string;
	type: "checkbox" | "radio";
	value: string;
	checked: boolean;
	valid: boolean;
	describedBy?: string;
	/** Accessible name when the visible label is an image. */
	label?: string;
	children: ReactNode;
}) => (
	<div className="relative mr-4 mb-0.5 inline-block pl-6">
		<input
			type={type}
			id={id}
			name={name}
			value={value}
			defaultChecked={checked}
			aria-describedby={describedBy}
			aria-label={label}
			className={cn("fb-check float-left -ml-6", valid && "is-valid")}
		/>
		<label htmlFor={id}>{children}</label>
	</div>
);

export const SM_2 = "sm:w-1/6";
export const SM_10 = "sm:w-5/6";
