import { Link } from "react-router";
import { FaEnvelope, FaUser } from "react-icons/fa6";
import {
	AdminSidebar,
	useRenewalAction,
	useRenewals,
	useToggleUserDisabled,
	type RenewalAction,
} from "@/features/admin";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { FbCard, FbCardBody } from "@/shared/components/layout/FbCard";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { AccountUser } from "@/shared/types";
import { accountFullName, expiryNote } from "@/shared/utils/account.utils";

const ICON = "inline-block h-[1em] w-[1.25em] align-[-0.125em]";
const NOTE = "mt-1 mb-4 text-[0.875em] text-fb-muted";

const RenewalCard = ({ user }: { user: AccountUser }) => {
	const action = useRenewalAction();
	const toggle = useToggleUserDisabled();
	const run = (name: RenewalAction) =>
		action.mutate({ id: user.id, action: name });
	return (
		<div className="mb-4 w-full px-3 md:w-1/2">
			<FbCard>
				<FbCardBody>
					<h3 className="mb-2 text-xl xl:text-xl">
						{accountFullName(user)} ({user.username})
					</h3>
					<p>{expiryNote(user, "Your")}.</p>
					<button
						type="button"
						className={fbButton("primary")}
						onClick={() => run("send-notice")}
					>
						<FaEnvelope className={ICON} aria-hidden /> Send Renewal Notice
					</button>
					<div className={NOTE}>Sends the notice to the user by email.</div>
					<button
						type="button"
						className={fbButton("secondary")}
						onClick={() => run("renew")}
					>
						Renew
					</button>
					<div className={NOTE}>
						Renews the account for a further 12 months.
					</div>
					<button
						type="button"
						className={fbButton("warning")}
						onClick={() => run("cancel")}
					>
						Cancel Paid Account
					</button>
					<div className={NOTE}>
						Cancels the paid account, returning it to a standard user account.
					</div>
					<button
						type="button"
						className={fbButton("warning")}
						onClick={() => toggle.mutate(user.id)}
					>
						Disable
					</button>
					<div className={NOTE}>Disable the account.</div>
					<Link
						className={fbButton("secondary", "md", "mt-1")}
						to={`/admin/users/${user.id}`}
					>
						<FaUser className={ICON} aria-hidden /> Show
					</Link>
				</FbCardBody>
			</FbCard>
		</div>
	);
};

/** Paid accounts due for renewal in the next month. */
const AdminRenewalsPage = () => {
	const { data } = useRenewals();
	const entries = data?.results ?? [];
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Manage Renewals</PageTitle>
				</Preamble>
			}
			sidebar={<AdminSidebar active="renewals" />}
		>
			{data && entries.length === 0 && (
				<WarningAlert variant="success" title="Congratulations!" titleAs="h2">
					<p>There are no accounts needing renewal.</p>
				</WarningAlert>
			)}
			{entries.length > 0 && (
				<>
					<p className="mb-1">
						The following accounts are due for renewal in the next month. For
						each user, you need to:
					</p>
					<ul>
						<li>generate an invoice, and/or</li>
						<li>
							use the task options for each account to process the renewal.
						</li>
					</ul>
					<h2>Renewals</h2>
					<div className="-mx-3 flex flex-wrap">
						{entries.map((user) => (
							<RenewalCard key={user.id} user={user} />
						))}
					</div>
				</>
			)}
		</PageLayout>
	);
};

export default AdminRenewalsPage;
