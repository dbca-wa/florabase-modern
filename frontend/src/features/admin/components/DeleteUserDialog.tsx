import { ConfirmDialog } from "@/shared/components/feedback/ConfirmDialog";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { AccountUser } from "@/shared/types";
import { accountFullName } from "@/shared/utils/account.utils";
import { useDeleteUser, useToggleUserDisabled } from "../hooks/useAdmin";

/** Asks before deleting an account, offering to disable it instead. */
export const DeleteUserDialog = ({
	user,
	onClose,
	onDeleted,
}: {
	user: AccountUser | null;
	onClose: () => void;
	onDeleted?: () => void;
}) => {
	const remove = useDeleteUser(onDeleted !== undefined);
	const toggle = useToggleUserDisabled();
	const name = user ? accountFullName(user) : "";

	const run = async (action: "delete" | "disable") => {
		if (!user) return;
		try {
			if (action === "delete") {
				await remove.mutateAsync(user.id);
				onDeleted?.();
			} else {
				await toggle.mutateAsync(user.id);
			}
			onClose();
		} catch {
			// The mutation reports the failure.
		}
	};

	return (
		<ConfirmDialog
			open={user !== null}
			title="Confirm account deletion"
			onClose={onClose}
			cancel={
				<button
					type="button"
					className={fbButton("secondary")}
					onClick={onClose}
				>
					Cancel
				</button>
			}
			actions={
				<>
					{user?.is_enabled && (
						<button
							type="button"
							className={fbButton("warning")}
							onClick={() => run("disable")}
						>
							Disable
						</button>
					)}
					<button
						type="button"
						className={fbButton("danger")}
						onClick={() => run("delete")}
					>
						Delete
					</button>
				</>
			}
		>
			<p>
				Are you sure you want to delete <strong>{name}’s</strong> account?{" "}
				{user?.is_enabled ? (
					<>
						In most cases, you should instead <strong>disable</strong> the
						account, so that it may be re-enabled later.
					</>
				) : (
					<>
						This account is already <strong>disabled</strong>.
					</>
				)}
			</p>
		</ConfirmDialog>
	);
};
