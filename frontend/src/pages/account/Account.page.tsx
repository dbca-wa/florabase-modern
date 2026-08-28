import { Link } from "react-router";
import { useAccount } from "@/features/account";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";

// The account area is only meaningful for a signed-in user; route protection is
// applied in the auth layer. This page reads the current account and presents it.

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
	<div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b py-3 last:border-b-0">
		<span className="font-medium text-gray-700">{label}</span>
		<span className="sm:text-right">{value}</span>
	</div>
);

const AccountPage = () => {
	const { data: account, isLoading, isError } = useAccount();

	if (isLoading) {
		return (
			<div className="container mx-auto px-4 py-10">
				<p className="text-gray-500">Loading your account...</p>
			</div>
		);
	}

	if (isError || !account) {
		return (
			<div className="container mx-auto px-4 py-10">
				<p className="text-red-600">
					Unable to load your account. Please try again later.
				</p>
			</div>
		);
	}

	const fullName = [account.first_name, account.last_name]
		.filter(Boolean)
		.join(" ");

	const hasFullSpecimenAccess = account.roles.includes("specimen");
	const accountType = hasFullSpecimenAccess
		? "Full Specimen Access"
		: "Standard Access";

	return (
		<div className="container mx-auto px-4 py-6 max-w-3xl">
			<main id="main-content" className="space-y-6">
				<Card>
					<CardHeader>
						<CardTitle>Account Information</CardTitle>
					</CardHeader>
					<CardContent>
						<Row label="Account Username" value={account.username} />
						<Row
							label="Account Password"
							value={
								<Link
									to="/account-password"
									className="text-blue-600 underline"
								>
									Change
								</Link>
							}
						/>
						{fullName && <Row label="Account Name" value={fullName} />}
						<Row
							label="Email Address"
							value={
								<span className="flex flex-col sm:items-end gap-1">
									<span>{account.email}</span>
									<Link
										to="/account-email"
										className="text-blue-600 underline text-sm"
									>
										Add another email address
									</Link>
								</span>
							}
						/>
						<Row label="Account Type" value={accountType} />
						{account.subscription && (
							<>
								<Row
									label="Subscription"
									value={
										account.subscription.is_active
											? "Active"
											: "Inactive"
									}
								/>
								{account.subscription.expires_at && (
									<Row
										label="Renewal Date"
										value={account.subscription.expires_at}
									/>
								)}
							</>
						)}
					</CardContent>
				</Card>

				<div className="flex flex-col sm:flex-row gap-3">
					<Button asChild className="min-h-[44px]">
						<Link to="/account-password">Change Password</Link>
					</Button>
					<Button asChild variant="outline" className="min-h-[44px]">
						<Link to="/account-email">Add Email Address</Link>
					</Button>
				</div>
			</main>
		</div>
	);
};

export default AccountPage;
