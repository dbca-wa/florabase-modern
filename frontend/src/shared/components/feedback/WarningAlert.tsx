import type { ReactNode } from "react";
import { cn } from "@/shared/utils";
import { SquareExclamationIcon } from "../icons";

interface WarningAlertProps {
	children: ReactNode;
	className?: string;
}

/**
 * The site's warning box: an exclamation icon beside the message, on the
 * warning colours. Links inside use the alert link style.
 */
export const WarningAlert = ({ children, className }: WarningAlertProps) => (
	<div
		className={cn(
			"relative mb-4 flex flex-row items-stretch rounded-fb border border-fb-notice-border bg-fb-notice-bg px-4 py-4 text-fb-notice-text [&_a]:font-bold [&_a]:text-inherit",
			className
		)}
	>
		<SquareExclamationIcon className="box-content h-8 w-10 shrink-0 self-stretch pt-4" />
		<div className="p-4 [&>:first-child]:mt-0 [&>:last-child]:mb-0">
			{children}
		</div>
	</div>
);
