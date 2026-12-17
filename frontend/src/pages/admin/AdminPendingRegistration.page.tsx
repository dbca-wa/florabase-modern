import { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaTrash, FaUser } from "react-icons/fa6";
import {
	AdminSidebar,
	DeleteUserDialog,
	PENDING_TASKS,
	pendingTaskSchema,
	useProcessPending,
	usePendingRegistrations,
	type PendingTask,
	type PendingTaskValues,
} from "@/features/admin";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import { FieldError } from "@/shared/components/form/FormFields";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { AccountUser } from "@/shared/types";
import {
	accountFullName,
	formatAccountMoment,
} from "@/shared/utils/account.utils";

const ICON = "inline-block h-[1em] w-[1.25em] align-[-0.125em]";

/** "1 March 2025 at 9:30 am", when the primary address was confirmed. */
const confirmationDate = (user: AccountUser): string => {
	const confirmed = user.emails.find((e) => e.is_primary)?.confirmed_on;
	return confirmed ? formatAccountMoment(confirmed) : "Not yet confirmed";
};

const PendingAccount = ({
	user,
	onDelete,
}: {
	user: AccountUser;
	onDelete: (user: AccountUser) => void;
}) => {
	const process = useProcessPending();
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<PendingTaskValues>({
		resolver: zodResolver(pendingTaskSchema),
		defaultValues: { task: "" },
	});
	const id = `task${user.id}`;

	const onSubmit = (values: PendingTaskValues) =>
		process.mutate({ id: user.id, task: values.task as PendingTask });

	return (
		<div>
			<h3>
				{accountFullName(user)} ({user.username})
			</h3>
			<div>
				<p>
					User confirmed their request for{" "}
					{user.requested_role === "specimen"
						? "specimen access"
						: "an unknown role"}{" "}
					on {confirmationDate(user)}.
				</p>
				<form onSubmit={handleSubmit(onSubmit)} noValidate>
					<div className="mb-4">
						<label className="mb-2 inline-block" htmlFor={id}>
							Task
						</label>
						<select
							className="fb-select"
							id={id}
							aria-invalid={errors.task ? true : undefined}
							aria-describedby={errors.task ? `${id}-error` : undefined}
							{...register("task")}
						>
							<option value="" />
							{PENDING_TASKS.map((task) => (
								<option key={task.value} value={task.value}>
									{task.label}
								</option>
							))}
						</select>
						<FieldError id={`${id}-error`} error={errors.task?.message} />
					</div>
					<button
						type="submit"
						className={fbButton("primary")}
						disabled={process.isPending}
					>
						Process
					</button>
				</form>
				<br />
				<div className="inline-flex">
					<Link
						className={fbButton("secondary", "md", "rounded-r-none")}
						to={`/admin/users/${user.id}`}
					>
						<FaUser className={ICON} aria-hidden /> Show
					</Link>
					<button
						type="button"
						className={fbButton("danger", "md", "-ml-px rounded-l-none")}
						onClick={() => onDelete(user)}
					>
						<FaTrash className={ICON} aria-hidden /> Delete
					</button>
				</div>
			</div>
		</div>
	);
};

/** Confirmed sign ups waiting for a decision on their request for specimen access. */
const AdminPendingRegistrationPage = () => {
	const { data } = usePendingRegistrations();
	const [deleting, setDeleting] = useState<AccountUser | null>(null);
	const entries = data?.results ?? [];
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Manage Pending Accounts</PageTitle>
				</Preamble>
			}
			sidebar={<AdminSidebar active="pendings" />}
		>
			{data && entries.length === 0 && (
				<WarningAlert variant="success" title="Congratulations!" titleAs="h2">
					<p>There are no users awaiting our reply.</p>
				</WarningAlert>
			)}
			{entries.length > 0 && (
				<>
					<p>
						These users have signed up and subsequently confirmed their email
						address and are now <strong>awaiting our reply</strong> on their
						request for more access to Florabase content.
					</p>
					<p>For each user, you need to determine:</p>
					<ol>
						<li>
							Whether they are permitted to have either Full or Basic Specimen
							access to Florabase.
						</li>
						<li>
							If so, whether they must be charged for this. (If so, generate the
							invoice.)
						</li>
						<li>
							You are then ready to process these requests by choosing an option
							from each user’s Task menu.
						</li>
					</ol>
					<div>
						{entries.map((user) => (
							<PendingAccount
								key={user.id}
								user={user}
								onDelete={setDeleting}
							/>
						))}
					</div>
				</>
			)}
			<DeleteUserDialog user={deleting} onClose={() => setDeleting(null)} />
		</PageLayout>
	);
};

export default AdminPendingRegistrationPage;
