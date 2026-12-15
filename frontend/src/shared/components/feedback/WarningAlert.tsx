import { useState, type ReactNode } from "react";
import { cn } from "@/shared/utils";
import { SquareExclamationIcon, SquareInfoIcon } from "../icons";

interface WarningAlertProps {
	children: ReactNode;
	className?: string;
	/** "danger" is the red error box used for form problems. */
	variant?: "warning" | "danger" | "info" | "success";
	/** A heading above the message. */
	title?: string;
	/** The heading element, chosen to fit the page outline; it looks the same either way. */
	titleAs?: "h2" | "h3" | "h4";
	/** Adds a close button that hides the box. */
	dismissible?: boolean;
	id?: string;
}

const VARIANTS = {
	warning:
		"border-fb-notice-border bg-fb-notice-bg text-fb-notice-text [&_a]:font-bold [&_a]:text-inherit",
	danger:
		"border-[#e09eac] bg-[#f0cfd6] text-[#470513] [&_a]:font-bold [&_a]:text-inherit",
	info: "border-[#bed6f6] bg-[#dfeafb] text-[#253d5d] [&_a]:font-bold [&_a]:text-inherit",
	success:
		"border-[#b0e4bb] bg-[#d8f1dd] text-[#174b22] [&_a]:font-bold [&_a]:text-inherit",
};

/**
 * The site's alert box: an exclamation icon beside the message. Warnings use
 * the notice colours and errors the danger colours. Links inside use the
 * alert link style.
 */
export const WarningAlert = ({
	children,
	className,
	variant = "warning",
	title,
	titleAs: Heading = "h4",
	dismissible = false,
	id,
}: WarningAlertProps) => {
	const [open, setOpen] = useState(true);
	if (!open) return null;
	return (
		<div
			id={id}
			role={variant === "danger" ? "alert" : undefined}
			className={cn(
				"relative mb-4 flex flex-row items-stretch rounded-fb border px-4 py-4",
				dismissible && "pr-12",
				VARIANTS[variant],
				className
			)}
		>
			{variant === "info" || variant === "success" ? (
				<SquareInfoIcon className="box-content h-8 w-10 shrink-0 self-stretch pt-4" />
			) : (
				<SquareExclamationIcon className="box-content h-8 w-10 shrink-0 self-stretch pt-4" />
			)}
			<div className="p-4 [&>:first-child]:mt-0 [&>:last-child]:mb-0">
				{title && (
					<Heading className="mt-0 mb-6 font-heading text-xl leading-[1.2] font-medium">
						{title}
					</Heading>
				)}
				{children}
			</div>
			{dismissible && (
				<button
					type="button"
					aria-label="Close"
					onClick={() => setOpen(false)}
					className="absolute top-0 right-0 z-[2] cursor-pointer px-4 py-5 opacity-50 hover:opacity-75"
				>
					<svg
						viewBox="0 0 16 16"
						className="h-4 w-4"
						fill="currentColor"
						aria-hidden
					>
						<path d="M.293.293a1 1 0 0 1 1.414 0L8 6.586 14.293.293a1 1 0 1 1 1.414 1.414L9.414 8l6.293 6.293a1 1 0 0 1-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 0 1-1.414-1.414L6.586 8 .293 1.707a1 1 0 0 1 0-1.414z" />
					</svg>
				</button>
			)}
		</div>
	);
};
