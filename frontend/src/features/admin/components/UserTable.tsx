import { useState } from "react";
import { Link } from "react-router";
import {
	FaPencil,
	FaToggleOff,
	FaToggleOn,
	FaTrash,
	FaUser,
} from "react-icons/fa6";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { AccountUser } from "@/shared/types";
import { cn } from "@/shared/utils";
import {
	accountFullName,
	formatRenewalDate,
	needsRenewal,
	roleNames,
} from "@/shared/utils/account.utils";
import { useToggleUserDisabled } from "../hooks/useAdmin";
import { DeleteUserDialog } from "./DeleteUserDialog";

const ICON = "inline-block h-[1em] w-[1.25em] align-[-0.125em]";
const ITEM =
	"flex w-full cursor-pointer items-center gap-1 rounded-none px-4 py-1 text-base whitespace-nowrap no-underline focus:bg-fb-light";

const Name = ({ user }: { user: AccountUser }) =>
	user.is_group ? (
		<>
			<strong>{user.group_name}</strong>
			{user.last_name && (
				<>
					<br /> Rep: {user.first_name} <strong>{user.last_name}</strong>
				</>
			)}
		</>
	) : (
		<>
			{user.first_name} <strong>{user.last_name}</strong>
		</>
	);

/** The display, edit, disable and delete controls for one account. */
const Manage = ({
	user,
	onDelete,
}: {
	user: AccountUser;
	onDelete: (user: AccountUser) => void;
}) => {
	const toggle = useToggleUserDisabled();
	const name = accountFullName(user);
	const verb = user.is_enabled ? "Disable" : "Enable";
	return (
		<div className="inline-flex" role="group">
			<Link
				className={fbButton("outline-secondary", "md", "rounded-r-none")}
				to={`/admin/users/${user.id}`}
				title={`Display the account of ${name}`}
				aria-label={`Display the account of ${name}`}
			>
				<FaUser className={ICON} aria-hidden />
			</Link>
			<DropdownMenu modal={false}>
				<DropdownMenuTrigger
					className={fbButton(
						"outline-secondary",
						"md",
						"-ml-px rounded-l-none after:ml-0 after:inline-block after:border-x-[0.3em] after:border-t-[0.3em] after:border-x-transparent after:align-[0.255em] after:content-['']"
					)}
					aria-label={`More actions for the account of ${name}`}
				/>
				<DropdownMenuContent
					align="start"
					className="min-w-40 rounded-fb border-black/[0.176] p-0 py-2 shadow-none"
				>
					<DropdownMenuItem asChild className={ITEM}>
						<Link
							to={`/admin/users/edit/${user.id}`}
							title={`Edit the account of ${name}`}
						>
							<FaPencil className={ICON} aria-hidden /> Edit
						</Link>
					</DropdownMenuItem>
					<DropdownMenuItem
						className={cn(ITEM, "text-fb-warning")}
						title={`${verb} the account of ${name}`}
						onSelect={() => toggle.mutate(user.id)}
					>
						{user.is_enabled ? (
							<FaToggleOff className={ICON} aria-hidden />
						) : (
							<FaToggleOn className={ICON} aria-hidden />
						)}{" "}
						{verb}
					</DropdownMenuItem>
					<DropdownMenuSeparator className="my-2 bg-black/[0.176]" />
					<DropdownMenuItem
						className={cn(ITEM, "text-fb-danger")}
						title={`Delete the account of ${name}`}
						onSelect={() => onDelete(user)}
					>
						<FaTrash className={ICON} aria-hidden /> Delete
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	);
};

/** Accounts with their roles and management controls. */
export const UserTable = ({ users }: { users: AccountUser[] }) => {
	const [deleting, setDeleting] = useState<AccountUser | null>(null);
	return (
		<>
			<table className="fb-table [&>:not(:first-child)]:border-t-0">
				<thead>
					<tr>
						<th className="text-left">Name</th>
						<th className="text-left">Username</th>
						<th className="text-left">Role</th>
						<th className="text-left">Manage</th>
					</tr>
				</thead>
				<tbody>
					{users.map((user) => {
						const renewal = needsRenewal(user);
						return (
							<tr
								key={user.id}
								className={cn(
									!user.is_enabled && "[&>*]:bg-[#e0e0e0]",
									renewal && "[&>*]:bg-[#f3e4d1]"
								)}
								title={
									renewal
										? `This account needed renewal on ${formatRenewalDate(user.renew_on)}`
										: undefined
								}
							>
								<td>
									<Name user={user} />
								</td>
								<td className="max-w-[200px] break-words">{user.username}</td>
								<td>
									{user.roles.length > 0 ? (
										roleNames(user).map((role) => (
											<span
												key={role}
												className="mr-1 inline-block rounded-fb bg-fb-secondary px-[0.65em] py-[0.35em] align-baseline text-[0.75em] leading-none font-bold whitespace-nowrap text-white"
											>
												{role}
											</span>
										))
									) : (
										<em>None</em>
									)}
								</td>
								<td>
									<Manage user={user} onDelete={setDeleting} />
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
			<DeleteUserDialog user={deleting} onClose={() => setDeleting(null)} />
		</>
	);
};
