import { useEffect, useId, useRef, type ReactNode } from "react";

interface ConfirmDialogProps {
	open: boolean;
	title: string;
	/** Called when the dialog is dismissed by its close button, Escape or Cancel. */
	onClose: () => void;
	children: ReactNode;
	/** The buttons after Cancel in the footer. */
	actions: ReactNode;
	cancel: ReactNode;
}

/**
 * A modal confirmation in the original site's Bootstrap modal style, built on
 * the native dialog element so focus is trapped and Escape closes it.
 */
export const ConfirmDialog = ({
	open,
	title,
	onClose,
	children,
	actions,
	cancel,
}: ConfirmDialogProps) => {
	const ref = useRef<HTMLDialogElement>(null);
	const titleId = useId();

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal?.();
		if (!open && dialog.open) dialog.close?.();
	}, [open]);

	return (
		<dialog
			ref={ref}
			aria-labelledby={titleId}
			onClose={onClose}
			className="m-auto w-[calc(100%-1rem)] max-w-[500px] rounded-fb-lg border border-black/[0.176] bg-white p-0 text-fb-body backdrop:bg-black/50"
		>
			<div className="flex items-center justify-between border-b border-fb-border p-4">
				<h2
					id={titleId}
					className="m-0 font-heading text-xl leading-normal font-medium"
				>
					{title}
				</h2>
				<button
					type="button"
					aria-label="Close"
					onClick={onClose}
					className="-my-2 -mr-2 ml-auto cursor-pointer p-2 opacity-50 hover:opacity-75"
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
			</div>
			<div className="p-4 [&>:last-child]:mb-0">{children}</div>
			<div className="flex flex-wrap items-center justify-end gap-2 border-t border-fb-border p-3">
				{cancel}
				{actions}
			</div>
		</dialog>
	);
};
