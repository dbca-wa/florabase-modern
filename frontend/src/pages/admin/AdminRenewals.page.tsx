import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

interface RenewalUser {
	id: number;
	full_name: string;
	username: string;
	your_account_expiry_note: string;
}

const AdminRenewalsPage = () => {
	// Mock data - in real app this would come from API
	const renewalUsers: RenewalUser[] = [
		{
			id: 1,
			full_name: "Dr. Michael Brown",
			username: "michael.brown@university.edu",
			your_account_expiry_note:
				"Your account expires on 31 December 2023",
		},
		{
			id: 2,
			full_name: "Research Institute Ltd",
			username: "admin@research-institute.org",
			your_account_expiry_note: "Your account expires on 15 January 2024",
		},
	];

	const handleSendNotice = (userId: number) => {
		// In real app, this would make an API call
		console.log(`Sending renewal notice to user ${userId}`);
	};

	const handleRenew = (userId: number) => {
		// In real app, this would make an API call
		console.log(`Renewing account for user ${userId}`);
	};

	const handleCancelPaidAccount = (userId: number) => {
		// In real app, this would make an API call
		console.log(`Cancelling paid account for user ${userId}`);
	};

	const handleDisable = (userId: number) => {
		// In real app, this would make an API call
		console.log(`Disabling account for user ${userId}`);
	};

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-9">
					<h2 className="mb-4">Account Renewals</h2>

					{renewalUsers.length > 0 ? (
						<>
							{/* Instructions */}
							<div className="mb-4">
								<p className="mb-1">
									The following accounts are due for renewal
									in the next month. For each user, you need
									to:
								</p>
								<ul>
									<li>generate an invoice, and/or</li>
									<li>
										use the task options for each account to
										process the renewal.
									</li>
								</ul>
							</div>

							<h2 className="h3 mb-4">Renewals</h2>

							{/* Renewals Grid */}
							<div className="row row-cols-1 row-cols-md-2 g-3">
								{renewalUsers.map((user) => (
									<div key={user.id} className="col">
										<Card className="h-100">
											<CardHeader>
												<CardTitle className="h5">
													{user.full_name} (
													{user.username})
												</CardTitle>
											</CardHeader>
											<CardContent className="d-flex flex-column">
												<p className="card-text mb-4">
													{
														user.your_account_expiry_note
													}
													.
												</p>

												{/* Action Buttons */}
												<div className="space-y-3 flex-grow-1">
													{/* Send Renewal Notice */}
													<div>
														<Button
															className="w-100 min-h-[44px] touch-manipulation mb-1"
															onClick={() =>
																handleSendNotice(
																	user.id
																)
															}
														>
															<i className="fa-duotone fa-envelope fa-fw me-2"></i>
															Send Renewal Notice
														</Button>
														<div className="text-muted small">
															Sends the notice to
															the user by email.
														</div>
													</div>

													{/* Renew */}
													<div>
														<Button
															variant="outline"
															className="w-100 min-h-[44px] touch-manipulation mb-1"
															onClick={() =>
																handleRenew(
																	user.id
																)
															}
														>
															Renew
														</Button>
														<div className="text-muted small">
															Renews the account
															for a further 12
															months.
														</div>
													</div>

													{/* Cancel Paid Account */}
													<div>
														<Button
															variant="outline"
															className="w-100 min-h-[44px] touch-manipulation mb-1 text-warning border-warning hover:bg-warning hover:text-white"
															onClick={() =>
																handleCancelPaidAccount(
																	user.id
																)
															}
														>
															Cancel Paid Account
														</Button>
														<div className="text-muted small">
															Cancels the paid
															account, returning
															it to a standard
															user account.
														</div>
													</div>

													{/* Disable */}
													<div>
														<Button
															variant="outline"
															className="w-100 min-h-[44px] touch-manipulation mb-1 text-warning border-warning hover:bg-warning hover:text-white"
															onClick={() =>
																handleDisable(
																	user.id
																)
															}
														>
															Disable
														</Button>
														<div className="text-muted small">
															Disable the account.
														</div>
													</div>

													{/* Show User */}
													<div className="mt-auto pt-3">
														<Button
															variant="outline"
															className="w-100 min-h-[44px] touch-manipulation"
															onClick={() =>
																(window.location.href = `/admin/users/${user.id}`)
															}
														>
															<i className="fa-solid fa-user fa-fw me-2"></i>
															Show
														</Button>
													</div>
												</div>
											</CardContent>
										</Card>
									</div>
								))}
							</div>
						</>
					) : (
						<Alert className="alert-success">
							<div className="flex items-start gap-3">
								<i className="fa-duotone fa-square-info fa-fw fa-2x text-green-600"></i>
								<div className="alert-fb-content">
									<h3 className="alert-heading font-semibold mb-2">
										Congratulations!
									</h3>
									<AlertDescription>
										There are no accounts needing renewal.
									</AlertDescription>
								</div>
							</div>
						</Alert>
					)}
				</main>

				{/* Sidebar */}
				<div className="col-lg-3">
					<AdminSidebar currentPage="renewals" />
				</div>
			</div>
		</div>
	);
};

// Admin Sidebar Component (reused)
const AdminSidebar = ({ currentPage }: { currentPage?: string }) => {
	return (
		<Card className="mt-5 mt-lg-0">
			<CardContent className="p-4">
				<h5 className="mb-3">Admin Tools</h5>
				<div className="list-group list-group-flush">
					<a
						href="/admin"
						className={`list-group-item list-group-item-action min-h-[44px] d-flex align-items-center ${
							currentPage === "dashboard" ? "active" : ""
						}`}
					>
						<i className="fa-solid fa-dashboard fa-fw me-2"></i>
						Dashboard
					</a>
					<a
						href="/admin/users"
						className={`list-group-item list-group-item-action min-h-[44px] d-flex align-items-center ${
							currentPage === "users" ? "active" : ""
						}`}
					>
						<i className="fa-solid fa-users fa-fw me-2"></i>
						Manage Users
					</a>
					<a
						href="/admin/pending-registration"
						className={`list-group-item list-group-item-action min-h-[44px] d-flex align-items-center ${
							currentPage === "pending-registration"
								? "active"
								: ""
						}`}
					>
						<i className="fa-solid fa-user-plus fa-fw me-2"></i>
						Pending Registrations
					</a>
					<a
						href="/admin/renewals"
						className={`list-group-item list-group-item-action min-h-[44px] d-flex align-items-center ${
							currentPage === "renewals" ? "active" : ""
						}`}
					>
						<i className="fa-solid fa-calendar-check fa-fw me-2"></i>
						Renewals
					</a>
					<a
						href="/admin/search-users"
						className={`list-group-item list-group-item-action min-h-[44px] d-flex align-items-center ${
							currentPage === "search-users" ? "active" : ""
						}`}
					>
						<i className="fa-solid fa-search fa-fw me-2"></i>
						Search Users
					</a>
				</div>
			</CardContent>
		</Card>
	);
};

export default AdminRenewalsPage;
