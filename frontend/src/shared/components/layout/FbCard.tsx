import type { ReactNode } from "react";
import { cn } from "@/shared/utils";

interface FbCardProps {
	children: ReactNode;
	className?: string;
}

/** A bordered box in the original site's card style. */
export const FbCard = ({ children, className }: FbCardProps) => (
	<div
		className={cn(
			"relative flex min-w-0 flex-col rounded-fb-lg border border-black/[0.176] bg-white",
			className
		)}
	>
		{children}
	</div>
);

/** The shaded strip across the top of a card. */
export const FbCardHeader = ({ children, className }: FbCardProps) => (
	<div
		className={cn(
			"rounded-t-[calc(var(--radius-fb-lg)-1px)] border-b border-black/[0.176] bg-[rgba(33,37,41,0.03)] px-4 py-2",
			className
		)}
	>
		{children}
	</div>
);

/** The padded content area of a card. */
export const FbCardBody = ({ children, className }: FbCardProps) => (
	<div className={cn("flex-auto p-4", className)}>{children}</div>
);
