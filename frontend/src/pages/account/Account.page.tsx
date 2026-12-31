import { Fragment, useState } from "react";
import { Link, useNavigate } from "react-router";
import { FaTrash } from "react-icons/fa6";
import { useAuthStore } from "@/app/providers/store.provider";
import { useAccount, useDeleteAccount } from "@/features/account";
import { ConfirmDialog } from "@/shared/components/feedback/ConfirmDialog";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { AccountUser } from "@/shared/types";
import {
	accountFullName,
	accountRepresentative,
	accountType,
	formatRenewalAmount,
	formatRenewalDate,
	formatTelephone,
	hasAddress,
	hasMissingData,
	isPayingCustomer,
	lastSeenDate,
	signedUpDate,
} from "@/shared/utils/account.utils";

const TH = "text-left align-top";
const NONE = <em>None recorded</em>;

/** The account's email addresses, each with the actions the original offers. */
const EmailRows = ({ account }: { account: AccountUser }) => {
	if (account.emails.length === 0) {
		return (
			<tr>
				<th className={TH}>Email Addresses</th>
				<td>{NONE}</td>
				<td>
					<Link to="/account-email">Add an email address</Link>
				</td>
			</tr>
		);
	}
	const deletable = account.emails.length > 1;
	return (
		<>
			<tr>
				<th className={TH} rowSpan={account.emails.length + 1}>
					Email Addresses
				</th>
			</tr>
			{account.emails.map((email) => (
				<tr key={email.id}>
					<td className="pb-4">
						<strong>{email.email_address}</strong>
						{email.is_primary && (
							<>
								<br />
								Primary email address
							</>
						)}
						{!email.confirmed_on && (
							<>
								<br />
								This address has not yet been confirmed! <br />
								<Link to={`/account-email/resend-confirmation/${email.id}`}>
									Resend Confirmation
								</Link>
							</>
						)}
						{!email.is_primary && (
							<>
								<br />
								<Link to={`/account-email/set-primary/${email.id}`}>
									Set Primary
								</Link>
							</>
						)}
					</td>
					<td>
						{deletable && !email.is_primary && (
							<Link
								to={`/account-email/delete/${email.id}`}
								className="text-fb-danger"
							>
								Delete
							</Link>
						)}
					</td>
				</tr>
			))}
			<tr>
				<td />
				<td>
					<Link to="/account-email">Add another email address</Link>
				</td>
			</tr>
		</>
	);
};

const Address = ({ account }: { account: AccountUser }) => {
	const address = account.address;
	if (!address || !hasAddress(account)) return <td>{NONE}</td>;
	return (
		<td className="h-card">
			<div className="p-adr">
				{(address.street1 || address.street2) && (
					<span className="p-street-address">
						{[address.street1, address.street2].filter(Boolean).map((line) => (
							<Fragment key={line}>
								{line},<br />
							</Fragment>
						))}
					</span>
				)}
				{[
					["p-locality", address.suburb],
					["p-region", address.state],
					["p-postal-code", address.postal_code],
					["p-country-name", address.country],
				]
					.filter(([, value]) => value)
					.map(([className, value]) => (
						<Fragment key={className}>
							<span className={className ?? undefined}>{value}</span>{" "}
						</Fragment>
					))}
			</div>
		</td>
	);
};

const AccountTable = ({ account }: { account: AccountUser }) => {
	const representative = accountRepresentative(account);
	return (
		<table className="fb-table">
			<tbody>
				<tr>
					<th className={TH}>Account Username</th>
					<td className="text-[calc(1.275rem+0.3vw)] xl:text-2xl">
						{account.username}
					</td>
					<td />
				</tr>
				<tr>
					<th className={TH}>Account Password</th>
					<td>
						<em>{account.has_security_question ? "hidden" : "Not recorded"}</em>
					</td>
					<td>
						<Link to="/account-password">Change</Link>
					</td>
				</tr>
				<tr>
					<th className={TH}>Account Name</th>
					<td>{accountFullName(account)}</td>
					<td />
				</tr>
				{representative && (
					<tr>
						<th className={TH}>Account Representative</th>
						<td>{representative}</td>
						<td />
					</tr>
				)}
				<EmailRows account={account} />
				<tr>
					<th className={TH}>Telephone</th>
					<td>
						{account.telephone ? formatTelephone(account.telephone) : NONE}
					</td>
					<td />
				</tr>
				<tr>
					<th className={TH}>Address</th>
					<Address account={account} />
					<td />
				</tr>
				<tr>
					<th className={TH}>Security Question</th>
					<td>
						<em>hidden</em>
					</td>
					<td />
				</tr>
				<tr>
					<th className={TH}>Account Type</th>
					<td>{accountType(account)}</td>
					<td />
				</tr>
				{isPayingCustomer(account) && (
					<>
						<tr>
							<th className={TH}>Account Renewal Date</th>
							<td>{formatRenewalDate(account.renew_on)}</td>
							<td />
						</tr>
						<tr>
							<th className={TH}>Account Renewal Amount</th>
							<td>{formatRenewalAmount(account.renew_amount)}</td>
							<td />
						</tr>
					</>
				)}
				<tr>
					<th className={TH}>Last Seen</th>
					<td>{lastSeenDate(account)}</td>
					<td />
				</tr>
				<tr>
					<th className={TH}>Signed Up On</th>
					<td>{signedUpDate(account)}</td>
					<td />
				</tr>
			</tbody>
		</table>
	);
};

/** The signed-in account's details, with links to change them. */
const AccountPage = () => {
	const { data: account, isError } = useAccount();
	const authStore = useAuthStore();
	const navigate = useNavigate();
	const remove = useDeleteAccount();
	const [confirming, setConfirming] = useState(false);

	const onDelete = async () => {
		try {
			await remove.mutateAsync();
			setConfirming(false);
			await authStore.logout();
			navigate("/", { replace: true });
		} catch {
			// The mutation reports the failure.
		}
	};

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Your Account</PageTitle>
				</Preamble>
			}
		>
			{isError && (
				<WarningAlert title="No such user">
					<p>There is no such user.</p>
				</WarningAlert>
			)}
			{account && (
				<>
					{hasMissingData(account) && (
						<WarningAlert>
							<p>
								<strong>Psst!</strong> Your account is missing some crucial
								information that will help you if you forget your password. You
								should edit your account and provide the values noted below as “
								<em>None recorded</em>”.
							</p>
						</WarningAlert>
					)}
					<AccountTable account={account} />
					<div
						className="mt-4 flex flex-wrap"
						role="toolbar"
						aria-label="Button toolbar"
					>
						<div className="mr-auto">
							<Link className={fbButton("primary", "lg")} to="/account/edit">
								Edit
							</Link>
						</div>
						<div>
							<button
								type="button"
								className={fbButton("danger", "lg")}
								title="Delete my account"
								onClick={() => setConfirming(true)}
							>
								<FaTrash
									className="inline-block h-[1em] w-[1.25em] align-[-0.125em]"
									aria-hidden
								/>{" "}
								Delete my account
							</button>
						</div>
					</div>
					<ConfirmDialog
						open={confirming}
						title="Confirm account deletion"
						onClose={() => setConfirming(false)}
						cancel={
							<button
								type="button"
								className={fbButton("secondary")}
								onClick={() => setConfirming(false)}
							>
								Cancel
							</button>
						}
						actions={
							<button
								type="button"
								className={fbButton("danger")}
								disabled={remove.isPending}
								onClick={onDelete}
							>
								<FaTrash
									className="inline-block h-[1em] w-[1.25em] align-[-0.125em]"
									aria-hidden
								/>{" "}
								Delete
							</button>
						}
					>
						<p>Are you sure you want to delete your account?</p>
					</ConfirmDialog>
				</>
			)}
		</PageLayout>
	);
};

export default AccountPage;
