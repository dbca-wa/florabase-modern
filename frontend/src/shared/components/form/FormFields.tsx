import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { FaAsterisk } from "react-icons/fa6";
import { cn } from "@/shared/utils";

/** The state shown by a field once the form has been submitted. */
const fieldState = (error: string | undefined, submitted: boolean) =>
	error ? "is-invalid" : submitted ? "is-valid" : undefined;

const LABEL =
	"pointer-events-none absolute top-0 left-0 h-full max-w-full origin-top-left truncate border border-transparent px-3 py-4 text-[rgba(33,37,41,0.65)] transition-[opacity,transform] duration-100 ease-in-out";
const FLOATED =
	"opacity-65 [transform:scale(0.85)_translateY(-0.5rem)_translateX(0.15rem)]";
const FLOATS_WHEN_USED =
	"peer-focus:opacity-65 peer-focus:[transform:scale(0.85)_translateY(-0.5rem)_translateX(0.15rem)] peer-[:not(:placeholder-shown)]:opacity-65 peer-[:not(:placeholder-shown)]:[transform:scale(0.85)_translateY(-0.5rem)_translateX(0.15rem)]";
const FLOATING_BOX = "pt-[1.625rem] pb-[0.625rem]";

/** The asterisk that marks a required field. */
const RequiredMark = () => (
	<FaAsterisk
		className="ml-1 inline-block h-[0.75em] w-auto align-[-0.05em] text-fb-secondary-light"
		aria-hidden
	/>
);

/** The message under a field that failed validation. */
export const FieldError = ({ id, error }: { id: string; error?: string }) =>
	error ? (
		<div id={id} className="mt-1 w-full text-[0.875em] text-fb-danger">
			{error}
		</div>
	) : null;

interface FieldProps {
	id: string;
	label: string;
	register: UseFormRegisterReturn;
	error?: string;
	/** Whether the form has been submitted, which marks accepted fields as valid. */
	submitted: boolean;
	required?: boolean;
}

interface InputFieldProps extends FieldProps {
	type?: "text" | "email" | "number" | "password" | "tel";
	minLength?: number;
	maxLength?: number;
	min?: number;
	max?: number;
}

/** A text input whose label sits inside it until it is used. */
export const FloatingInput = ({
	id,
	label,
	register,
	error,
	submitted,
	required,
	type = "text",
	...limits
}: InputFieldProps) => (
	<div className="relative mb-2">
		<input
			id={id}
			type={type}
			placeholder=" "
			required={required}
			aria-invalid={error ? true : undefined}
			aria-describedby={error ? `${id}-error` : undefined}
			className={cn(
				"fb-input peer h-[calc(3.5rem+2px)]",
				FLOATING_BOX,
				fieldState(error, submitted)
			)}
			{...limits}
			{...register}
		/>
		<label htmlFor={id} className={cn(LABEL, FLOATS_WHEN_USED)}>
			{label}
			{required && <RequiredMark />}
		</label>
		<FieldError id={`${id}-error`} error={error} />
	</div>
);

/** A multi-line input whose label sits inside it until it is used. */
export const FloatingTextarea = ({
	id,
	label,
	register,
	error,
	submitted,
	required,
}: FieldProps) => (
	<div className="relative mb-2">
		<textarea
			id={id}
			placeholder=" "
			required={required}
			aria-invalid={error ? true : undefined}
			aria-describedby={error ? `${id}-error` : undefined}
			className={cn(
				"fb-input peer min-h-[118px]",
				FLOATING_BOX,
				fieldState(error, submitted)
			)}
			{...register}
		/>
		<label htmlFor={id} className={cn(LABEL, FLOATS_WHEN_USED)}>
			{label}
			{required && <RequiredMark />}
		</label>
		<FieldError id={`${id}-error`} error={error} />
	</div>
);

interface Option {
	value: string;
	label: string;
}

/** A select whose label is always shown small above the chosen option. */
export const FloatingSelect = ({
	id,
	label,
	register,
	error,
	submitted,
	required,
	options,
	help,
}: FieldProps & { options: Option[]; help?: string }) => {
	const describedBy = [help ? `${id}-help` : null, error ? `${id}-error` : null]
		.filter(Boolean)
		.join(" ");
	return (
		<div className="relative mb-2">
			<select
				id={id}
				required={required}
				aria-invalid={error ? true : undefined}
				aria-describedby={describedBy || undefined}
				className={cn(
					"fb-select h-[calc(3.5rem+2px)]",
					FLOATING_BOX,
					fieldState(error, submitted)
				)}
				{...register}
			>
				<option value="" />
				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
			{help && (
				<div id={`${id}-help`} className="mt-1 text-[0.875em] text-fb-muted">
					{help}
				</div>
			)}
			<label htmlFor={id} className={cn(LABEL, FLOATED)}>
				{label}
				{required && <RequiredMark />}
			</label>
			<FieldError id={`${id}-error`} error={error} />
		</div>
	);
};

/** A group of radio buttons with the question on the left and the choices on the right. */
export const RadioRow = ({
	name,
	label,
	options,
	register,
	error,
	submitted,
}: {
	name: string;
	label: string;
	options: Option[];
	register: UseFormRegisterReturn;
	error?: string;
	submitted: boolean;
}) => (
	<fieldset className="-mx-3 my-6 flex flex-wrap">
		<legend className="float-left mb-0 w-full px-3 py-[calc(0.375rem+1px)] pt-0 sm:w-1/3">
			{label}
		</legend>
		<div className="w-full px-3 sm:w-2/3">
			{options.map((option, index) => (
				<div
					key={option.value}
					className="relative mr-4 mb-0.5 inline-block pl-6"
				>
					<input
						type="radio"
						id={`${name}${index + 1}`}
						value={option.value}
						className={cn(
							"fb-check float-left -ml-6",
							fieldState(error, submitted)
						)}
						{...register}
					/>
					<label htmlFor={`${name}${index + 1}`}>{option.label}</label>
				</div>
			))}
			<FieldError id={`${name}-error`} error={error} />
		</div>
	</fieldset>
);

const STACKED_LABEL = "mb-2 inline-block";

/** A labelled text input with the label above it. */
export const StackedInput = ({
	id,
	label,
	register,
	error,
	submitted,
	required,
	type = "text",
	large,
	help,
	...limits
}: InputFieldProps & { large?: boolean; help?: ReactNode }) => {
	const describedBy = [help ? `${id}-help` : null, error ? `${id}-error` : null]
		.filter(Boolean)
		.join(" ");
	return (
		<div className="mb-4">
			<label htmlFor={id} className={STACKED_LABEL}>
				{label}
				{required && <RequiredMark />}
			</label>
			<input
				id={id}
				type={type}
				required={required}
				aria-invalid={error ? true : undefined}
				aria-describedby={describedBy || undefined}
				className={cn(
					"fb-input",
					large && "rounded-fb-lg px-4 py-2 text-xl",
					fieldState(error, submitted)
				)}
				{...limits}
				{...register}
			/>
			{help && (
				<div id={`${id}-help`} className="mt-1 text-[0.875em] text-fb-muted">
					{help}
				</div>
			)}
			<FieldError id={`${id}-error`} error={error} />
		</div>
	);
};

/** A labelled multi-line input with the label above it. */
export const StackedTextarea = ({
	id,
	label,
	register,
	error,
	submitted,
	required,
}: FieldProps) => (
	<div className="mb-4">
		<label htmlFor={id} className={STACKED_LABEL}>
			{label}
			{required && <RequiredMark />}
		</label>
		<textarea
			id={id}
			required={required}
			aria-invalid={error ? true : undefined}
			aria-describedby={error ? `${id}-error` : undefined}
			className={cn("fb-input min-h-[100px]", fieldState(error, submitted))}
			{...register}
		/>
		<FieldError id={`${id}-error`} error={error} />
	</div>
);

/** The heading of a group of fields. */
export const FormLegend = ({ children }: { children: ReactNode }) => (
	<legend className="float-left mb-2 w-full p-0 text-[calc(1.275rem+0.3vw)] leading-normal xl:text-2xl">
		{children}
	</legend>
);

const H_LABEL =
	"w-full px-3 py-[calc(0.375rem+1px)] leading-normal md:w-1/4 md:flex-none";
const H_CONTROL = "w-full px-3 md:w-3/4 md:flex-none";

/** A text input with the label beside it from medium screens up. */
export const HorizontalInput = ({
	id,
	label,
	register,
	error,
	submitted,
	required,
	help,
	type = "text",
	...limits
}: InputFieldProps & { help?: ReactNode }) => {
	const describedBy = [help ? `${id}-help` : null, error ? `${id}-error` : null]
		.filter(Boolean)
		.join(" ");
	return (
		<div className="-mx-3 mb-4 flex flex-wrap">
			<label htmlFor={id} className={H_LABEL}>
				{label}
				{required && <RequiredMark />}
			</label>
			<div className={H_CONTROL}>
				<input
					id={id}
					type={type}
					required={required}
					aria-invalid={error ? true : undefined}
					aria-describedby={describedBy || undefined}
					className={cn("fb-input", fieldState(error, submitted))}
					{...limits}
					{...register}
				/>
				{help && (
					<div id={`${id}-help`} className="mt-1 text-[0.875em] text-fb-muted">
						{help}
					</div>
				)}
				<FieldError id={`${id}-error`} error={error} />
			</div>
		</div>
	);
};

/** A multi-line input with the label beside it from medium screens up. */
export const HorizontalTextarea = ({
	id,
	label,
	register,
	error,
	submitted,
	required,
}: FieldProps) => (
	<div className="-mx-3 mb-4 flex flex-wrap">
		<label htmlFor={id} className={H_LABEL}>
			{label}
			{required && <RequiredMark />}
		</label>
		<div className={H_CONTROL}>
			<textarea
				id={id}
				required={required}
				aria-invalid={error ? true : undefined}
				aria-describedby={error ? `${id}-error` : undefined}
				className={cn("fb-input min-h-[110px]", fieldState(error, submitted))}
				{...register}
			/>
			<FieldError id={`${id}-error`} error={error} />
		</div>
	</div>
);

/** A group of inline radio buttons with the question beside it from medium screens up. */
export const HorizontalRadios = ({
	name,
	label,
	options,
	register,
	error,
	submitted,
	required,
	flush,
}: {
	name: string;
	label: string;
	options: Option[];
	register: UseFormRegisterReturn;
	error?: string;
	submitted: boolean;
	required?: boolean;
	/** Removes the space below the group. */
	flush?: boolean;
}) => (
	<fieldset className={cn("-mx-3 flex flex-wrap", flush ? "mb-0" : "mb-4")}>
		<legend className={cn(H_LABEL, "float-left mb-0 pt-0 text-base")}>
			{label}
			{required && <RequiredMark />}
		</legend>
		<div className={H_CONTROL}>
			{options.map((option, index) => (
				<div
					key={option.value}
					className="relative mr-4 inline-block min-h-6 pl-6"
				>
					<input
						type="radio"
						id={`${name}${index + 1}`}
						value={option.value}
						required={required}
						className={cn(
							"fb-check float-left -ml-6",
							fieldState(error, submitted)
						)}
						{...register}
					/>
					<label htmlFor={`${name}${index + 1}`}>{option.label}</label>
				</div>
			))}
			<FieldError id={`${name}-error`} error={error} />
		</div>
	</fieldset>
);
