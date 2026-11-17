import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { CodeOption } from "@/shared/types";
import { cn } from "@/shared/utils";
import { AREA_GROUPS, MAX_AREAS } from "../utils/search.constants";

interface FeatureSelectProps {
	id: string;
	options: CodeOption[];
	value: string[];
	onChange: (value: string[]) => void;
	describedBy?: string;
	valid?: boolean;
}

/**
 * Picks up to a few areas from a long grouped list: the chosen areas show as
 * removable tags and typing narrows the list. Each chosen area is also held
 * in a hidden `f[]` field so the surrounding form submits it.
 */
export const FeatureSelect = ({
	id,
	options,
	value,
	onChange,
	describedBy,
	valid = false,
}: FeatureSelectProps) => {
	const listId = useId();
	const inputRef = useRef<HTMLInputElement>(null);
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [active, setActive] = useState(0);
	const labels = useMemo(
		() => new Map(options.map((o) => [o.code, o.label])),
		[options]
	);
	const available = useMemo(() => {
		const term = query.trim().toLowerCase();
		return options.filter(
			(o) =>
				!value.includes(o.code) &&
				(!term || o.label.toLowerCase().includes(term))
		);
	}, [options, value, query]);
	const full = value.length >= MAX_AREAS;
	const add = (code: string) => {
		if (full) return;
		onChange([...value, code]);
		setQuery("");
		setActive(0);
	};
	const remove = (code: string) => onChange(value.filter((v) => v !== code));
	const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === "ArrowDown") {
			event.preventDefault();
			setOpen(true);
			setActive((a) => Math.min(a + 1, available.length - 1));
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			setActive((a) => Math.max(a - 1, 0));
		} else if (event.key === "Enter" && open) {
			event.preventDefault();
			const choice = available[active];
			if (choice) add(choice.code);
		} else if (event.key === "Escape") {
			setOpen(false);
		} else if (event.key === "Backspace" && !query && value.length > 0) {
			remove(value[value.length - 1]);
		}
	};
	return (
		<div className="relative">
			<div
				className={cn(
					"fb-select flex min-h-[38px] cursor-text flex-wrap items-center gap-x-1",
					valid && "is-valid"
				)}
				onClick={() => inputRef.current?.focus()}
			>
				{value.map((code) => (
					<span
						key={code}
						className="inline-flex items-center rounded-fb border border-[#d0d0d0] bg-[#efefef] px-1.5 text-sm leading-[1.4]"
					>
						{labels.get(code) ?? code}
						<button
							type="button"
							title="Remove this item"
							aria-label={`Remove ${labels.get(code) ?? code}`}
							className="ml-1.5 cursor-pointer border-l border-[#d0d0d0] pl-1.5 leading-none"
							onClick={(event) => {
								event.stopPropagation();
								remove(code);
							}}
						>
							×
						</button>
						<input type="hidden" name="f[]" value={code} />
					</span>
				))}
				<input
					ref={inputRef}
					id={id}
					type="text"
					role="combobox"
					aria-expanded={open}
					aria-controls={listId}
					aria-autocomplete="list"
					aria-describedby={describedBy}
					autoComplete="off"
					value={query}
					disabled={full}
					className="min-w-[4ch] flex-1 border-0 bg-transparent p-0 outline-none"
					onChange={(event) => {
						setQuery(event.target.value);
						setActive(0);
						setOpen(true);
					}}
					onFocus={() => setOpen(true)}
					onBlur={() => setOpen(false)}
					onKeyDown={onKeyDown}
				/>
			</div>
			{open && available.length > 0 && (
				<ul
					id={listId}
					role="listbox"
					className="absolute z-10 mt-px max-h-72 w-full overflow-auto rounded-fb border border-fb-border bg-white py-1 shadow-sm"
					onMouseDown={(event) => event.preventDefault()}
				>
					{AREA_GROUPS.map((group) => {
						const items = available.filter((o) => o.group === group.value);
						if (items.length === 0) return null;
						return (
							<li key={group.value} role="presentation">
								<div className="px-3 py-1 text-sm font-bold text-fb-secondary">
									{group.label}
								</div>
								<ul role="group" aria-label={group.label}>
									{items.map((item) => {
										const selected = available[active]?.code === item.code;
										return (
											<li
												key={item.code}
												role="option"
												aria-selected={selected}
												className={cn(
													"cursor-pointer px-3 py-1",
													selected && "bg-fb-light"
												)}
												onClick={() => add(item.code)}
											>
												{item.label}
											</li>
										);
									})}
								</ul>
							</li>
						);
					})}
				</ul>
			)}
		</div>
	);
};
