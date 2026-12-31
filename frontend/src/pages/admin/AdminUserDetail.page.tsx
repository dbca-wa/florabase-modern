import { Fragment, useState, type ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { FaPencil, FaTrash, FaUsers } from "react-icons/fa6";
import { DeleteUserDialog, useAdminUser } from "@/features/admin";
import { Error404Page } from "@/shared/components/feedback/ErrorStatus";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { AccountUser } from "@/shared/types";
import {
	ROLE_NAMES,
	accountFullName,
	filingLetter,
	formatAccountMoment,
	formatRenewalAmount,
	formatRenewalDate,
	hasMissingData,
	isPayingCustomer,
	lastSeenDate,
	needsRenewal,
	roleNames,
	signedUpDate,
} from "@/shared/utils/account.utils";

const ICON = "inline-block h-[1em] w-[1.25em] align-[-0.125em]";

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
	<tr>
		<th className="text-left" scope="row">
			{label}
		</th>
		<td>{children}</td>
	</tr>
);

/** A row shown only when the account has a value for it. */
const OptionalRow = ({
	label,
	value,
}: {
	label: string;
	value: string | null | undefined;
}) => (value ? <Row label={label}>{value}</Row> : null);

const Details = ({ user }: { user: AccountUser }) => (
	<table className="fb-table fb-table-striped">
		<tbody>
			<Row label="Shared (Group) Account?">{user.is_group ? "Yes" : "No"}</Row>
			<Row label="Username">{user.username}</Row>
			{user.emails.length > 0 && (
				<Row label="Email Addresses">
					{user.emails.map((email) => (
						<Fragment key={email.id}>
							<a href={`mailto:${email.email_address}`}>
								{email.email_address}
							</a>
							{email.is_primary && " (Primary)"}{" "}
						</Fragment>
					))}
				</Row>
			)}
			<Row label="Roles">{roleNames(user).join(", ")}</Row>
			<Row label="Given Name">{user.first_name || "Not set"}</Row>
			<Row label="Surname">{user.last_name || "Not set"}</Row>
			<Row label="Company or Group Name">{user.group_name || "Not set"}</Row>
			<Row label="Requested Role">
				{user.requested_role ? ROLE_NAMES[user.requested_role] : "Unknown"}
			</Row>
			<OptionalRow label="Telephone" value={user.telephone} />
			<OptionalRow label="Street 1" value={user.address?.street1} />
			<OptionalRow label="Street 2" value={user.address?.street2} />
			<OptionalRow label="Suburb" value={user.address?.suburb} />
			<OptionalRow label="State" value={user.address?.state} />
			<OptionalRow label="Postal Code" value={user.address?.postal_code} />
			<OptionalRow label="Country" value={user.address?.country} />
			{isPayingCustomer(user) && (
				<>
					<Row label="Renew On">{formatRenewalDate(user.renew_on)}</Row>
					<Row label="Renew Amount">
						{formatRenewalAmount(user.renew_amount) ?? "Not set"}
					</Row>
				</>
			)}
			<Row label="Enabled?">{user.is_enabled ? "Yes" : "No"}</Row>
			<Row label="Last Seen On">{lastSeenDate(user)}</Row>
		</tbody>
	</table>
);

/** One account as an administrator sees it. */
const AdminUserDetailPage = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const { data: user, isError } = useAdminUser(id);
	const [deleting, setDeleting] = useState(false);

	if (isError) return <Error404Page />;
	if (!user) return null;

	const representative =
		user.is_group && user.last_name
			? `Representative ${user.first_name ?? ""} ${user.last_name}`
			: undefined;

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle subtitle={representative}>
						{accountFullName(user)}
					</PageTitle>
				</Preamble>
			}
		>
			<div className="mb-4 inline-flex" role="group" aria-label="Button group">
				<Link
					className={fbButton("secondary", "md", "rounded-r-none")}
					to={`/admin/users?letter=${filingLetter(user)}`}
				>
					<FaUsers className={ICON} aria-hidden /> List by Surname
				</Link>
				<Link
					className={fbButton("secondary", "md", "-ml-px rounded-l-none")}
					to={`/admin/users/edit/${user.id}`}
				>
					<FaPencil className={ICON} aria-hidden /> Edit
				</Link>
			</div>
			{needsRenewal(user) && (
				<WarningAlert variant="info">
					<p>
						This account needs renewal. Visit the{" "}
						<Link to="/admin/renewals">Renewals</Link> page to manage this
						account.
					</p>
				</WarningAlert>
			)}
			{hasMissingData(user) && (
				<WarningAlert>
					<p>
						<strong>Psst!</strong> This account is missing some crucial
						information. The user sees this message if they access their Account
						page when signed in.
					</p>
				</WarningAlert>
			)}
			{!user.is_enabled && (
				<WarningAlert>
					This account is <strong>disabled</strong>.
				</WarningAlert>
			)}
			<Details user={user} />
			<p>
				<strong>Signed Up On:</strong> {signedUpDate(user)}
				{user.added_by && (
					<>
						<br />
						<strong>Added By:</strong> {user.added_by}
						{user.added_on && ` on ${formatAccountMoment(user.added_on)}`}
					</>
				)}
				{user.updated_by && (
					<>
						<br />
						<strong>Updated By:</strong> {user.updated_by}
						{user.updated_on && ` on ${formatAccountMoment(user.updated_on)}`}
					</>
				)}
			</p>
			<hr className="my-4 border-t border-current opacity-25" />
			<p>
				<button
					type="button"
					className={fbButton("danger")}
					title={`Delete the account of ${accountFullName(user)}`}
					onClick={() => setDeleting(true)}
				>
					<FaTrash className={ICON} aria-hidden /> Delete
				</button>
			</p>
			<DeleteUserDialog
				user={deleting ? user : null}
				onClose={() => setDeleting(false)}
				onDeleted={() => navigate(`/admin/users?letter=${filingLetter(user)}`)}
			/>
		</PageLayout>
	);
};

export default AdminUserDetailPage;
