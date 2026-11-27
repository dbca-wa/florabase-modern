import type { ReactNode } from "react";
import { cn } from "@/shared/utils";

// Card parts in the original site's Bootstrap card style.

export const Card = ({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) => (
	<div
		className={cn(
			"relative flex min-w-0 flex-col rounded-fb-lg border border-black/[0.176] bg-white break-words text-fb-body",
			className
		)}
	>
		{children}
	</div>
);

export const CardHeader = ({
	children,
	as: Tag = "h2",
	className,
	id,
}: {
	children: ReactNode;
	as?: "h2" | "h3" | "div";
	className?: string;
	id?: string;
}) => (
	<Tag
		id={id}
		className={cn(
			"mt-0 rounded-t-[calc(0.2rem-1px)] border-b border-black/[0.176] bg-[rgba(33,37,41,0.03)] px-4 py-2",
			Tag === "div"
				? "mb-0"
				: "mb-4 font-heading text-[calc(1.275rem+0.3vw)] leading-[1.2] font-medium text-fb-muted xl:text-2xl",
			className
		)}
	>
		{children}
	</Tag>
);

export const CardBody = ({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) => (
	<div
		className={cn("flex-auto p-4 [&>p:last-child]:mb-0 [&>p]:mb-4", className)}
	>
		{children}
	</div>
);

export const CardFooter = ({ children }: { children: ReactNode }) => (
	<div className="rounded-b-[calc(0.2rem-1px)] border-t border-black/[0.176] bg-[rgba(33,37,41,0.03)] px-4 py-2">
		{children}
	</div>
);

/** A flush list inside a card, items divided by rules. */
export const CardList = ({ items }: { items: ReactNode[] }) => (
	<ul className="mb-0 flex flex-col border-t border-black/[0.176] pl-0">
		{items.map((item, index) => (
			<li
				key={index}
				className="border-b border-fb-border bg-white px-4 py-2 last:border-b-0"
			>
				{item}
			</li>
		))}
	</ul>
);
