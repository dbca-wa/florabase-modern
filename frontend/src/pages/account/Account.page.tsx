import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

interface EmailAddress {
	id: number;
	email_address: string;
	is_primary: boolean;
	is_confirmed: boolean;
	may_be_deleted: boolean;
}

interface AccountData {
	id: number;
	username: string;
	full_name: string;
	account_representative?: string;
	is_group_with_account_rep: boolean;
	email_addresses: EmailAddress[];
	has_email_addresses: boolean;
	count_email_addresses: number;
	telephone?: string;
	has_address: boolean;
	street1?: string;
	street2?: string;
	suburb?: string;
	state?: string;
	postal_code?: string;
	country?: string;
	has_security_qanda: boolean;
	account_type: string;
	is_paying_customer: boolean;
	renewal_date?: string;
	renewal_amount?: string;
	last_seen_date: string;
	signed_up_date: string;
	is_account_editable: boolean;
	has_missing_data: boolean;
}

const AccountPage = () => {
	const [showDeleteModal, setShowDeleteModal] = useState(false);

	// Mock data - in real app this would come from API
	const accountData: AccountData = {
		id: 1,
		username: "john.smith@example.com",
		full_name: "John Smith",
		is_group_with_account_rep: false,
		email_addresses: [
			{
				id: 1,
				email_address: "john.smith@example.com",
				is_primary: true,
				is_confirmed: true,
				may_be_deleted: false,
			},
			{
				id: 2,
				email_address: "j.smith@university.edu",
				is_primary: false,
				is_confirmed: false,
				may_be_deleted: true,
			},
		],
		has_email_addresses: true,
		count_email_addresses: 2,
		telephone: "+61 8 9123 4567",
		has_address: true,
		street1: "123 Research Drive",
		suburb: "Perth",
		state: "WA",
		postal_code: "6000",
		country: "Australia",
		has_security_qanda: true,
		account_type: "Full Specimen Access",
		is_paying_customer: true,
		renewal_date: "31 December 2024",
		renewal_amount: "$150.00 AUD",
		last_seen_date: "16 December 2023",
		signed_up_date: "15 January 2023",
		is_account_editable: true,
		has_missing_data: false,
	};

	const handleDeleteAccount = () => {
		// In real app, this would make an API call
		console.log("Deleting account");
		setShowDeleteModal(false);
	};

	const handleResendConfirmation = (emailId: number) => {
		// In real app, this would make an API call
		console.log(`Resending confirmation for email ${emailId}`);
	};

	const handleSetPrimary = (emailId: number) => {
		// In real app, this would make an API call
		console.log(`Setting email ${emailId} as primary`);
	};

	const handleDeleteEmail = (emailId: number) => {
		// In real app, this would make an API call
		console.log(`Deleting email ${emailId}`);
	};

	return (
		<div className="container mt-5">
			<main className="col">
				{/* Missing Data Warning */}
				{accountData.has_missing_data && (
					<Alert className="mb-4">
						<div className="flex items-start gap-3">
							<i className="fa-duotone fa-square-exclamation fa-fw fa-2x text-yellow-600"></i>
							<div className="alert-fb-content">
								<AlertDescription>
									<p>
										<strong>Psst!</strong> Your account is
										missing some crucial information that
										will help you if you forget your
										password. You should edit your account
										and provide the values noted below as "
										<em>None recorded</em>".
									</p>
								</AlertDescription>
							</div>
						</div>
					</Alert>
				)}

				{/* Account Information */}
				<Card className="mb-4">
					<CardHeader>
						<CardTitle>Account Information</CardTitle>
					</CardHeader>
					<CardContent>
						{/* Desktop Table View */}
						<div className="d-none d-md-block">
							<table className="table">
								<tbody>
									<tr>
										<th className="w-25">
											Account Username
										</th>
										<td className="fs-4">
											{accountData.username}
										</td>
										<td className="w-25"></td>
									</tr>
									<tr>
										<th>Account Password</th>
										<td>
											<em>hidden</em>
										</td>
										<td>
											<a
												href="/account-password"
												className="text-blue-600 underline min-h-[44px] inline-block py-1"
											>
												Change
											</a>
										</td>
									</tr>
									<tr>
										<th>Account Name</th>
										<td>{accountData.full_name}</td>
										<td></td>
									</tr>
									{accountData.is_group_with_account_rep && (
										<tr>
											<th>Account Representative</th>
											<td>
												{
													accountData.account_representative
												}
											</td>
											<td></td>
										</tr>
									)}
									{accountData.has_email_addresses ? (
										<>
											<tr>
												<th
													rowSpan={
														accountData.count_email_addresses +
														1
													}
												>
													Email Addresses
												</th>
											</tr>
											{accountData.email_addresses.map(
												(email) => (
													<tr key={email.id}>
														<td className="pb-3">
															<strong>
																{
																	email.email_address
																}
															</strong>
															{email.is_primary && (
																<>
																	<br />
																	Primary
																	email
																	address
																</>
															)}
															{!email.is_confirmed && (
																<>
																	<br />
																	This address
																	has not yet
																	been
																	confirmed!
																	<br />
																	<button
																		className="btn btn-link p-0 text-blue-600 underline"
																		onClick={() =>
																			handleResendConfirmation(
																				email.id
																			)
																		}
																	>
																		Resend
																		Confirmation
																	</button>
																</>
															)}
															{!email.is_primary && (
																<>
																	<br />
																	<button
																		className="btn btn-link p-0 text-blue-600 underline"
																		onClick={() =>
																			handleSetPrimary(
																				email.id
																			)
																		}
																	>
																		Set
																		Primary
																	</button>
																</>
															)}
														</td>
														<td>
															{email.may_be_deleted && (
																<button
																	className="btn btn-link p-0 text-danger underline"
																	onClick={() =>
																		handleDeleteEmail(
																			email.id
																		)
																	}
																>
																	Delete
																</button>
															)}
														</td>
													</tr>
												)
											)}
											<tr>
												<td></td>
												<td>
													<a
														href="/account-email"
														className="text-blue-600 underline min-h-[44px] inline-block py-1"
													>
														Add another email
														address
													</a>
												</td>
											</tr>
										</>
									) : (
										<tr>
											<th>Email Addresses</th>
											<td>
												<em>None recorded</em>
											</td>
											<td>
												<a
													href="/account-email"
													className="text-blue-600 underline min-h-[44px] inline-block py-1"
												>
													Add an email address
												</a>
											</td>
										</tr>
									)}
									<tr>
										<th>Telephone</th>
										<td>
											{accountData.telephone || (
												<em>None recorded</em>
											)}
										</td>
										<td></td>
									</tr>
									<tr>
										<th>Address</th>
										<td
											className={
												accountData.has_address
													? "h-card"
													: ""
											}
										>
											{accountData.has_address ? (
												<div className="p-adr">
													{accountData.street1 && (
														<span className="p-street-address">
															{
																accountData.street1
															}
															,<br />
															{accountData.street2 && (
																<>
																	{
																		accountData.street2
																	}
																	,<br />
																</>
															)}
														</span>
													)}
													{accountData.suburb && (
														<span className="p-locality">
															{accountData.suburb}{" "}
														</span>
													)}
													{accountData.state && (
														<span className="p-region">
															{accountData.state}{" "}
														</span>
													)}
													{accountData.postal_code && (
														<span className="p-postal-code">
															{
																accountData.postal_code
															}{" "}
														</span>
													)}
													{accountData.country && (
														<span className="p-country-name">
															{
																accountData.country
															}
														</span>
													)}
												</div>
											) : (
												<em>None recorded</em>
											)}
										</td>
										<td></td>
									</tr>
									<tr>
										<th>Security Question</th>
										<td>
											<em>
												{accountData.has_security_qanda
													? "hidden"
													: "Not recorded"}
											</em>
										</td>
										<td></td>
									</tr>
									<tr>
										<th>Account Type</th>
										<td>{accountData.account_type}</td>
										<td></td>
									</tr>
									{accountData.is_paying_customer && (
										<>
											<tr>
												<th>Account Renewal Date</th>
												<td>
													{accountData.renewal_date}
												</td>
												<td></td>
											</tr>
											<tr>
												<th>Account Renewal Amount</th>
												<td>
													{accountData.renewal_amount}
												</td>
												<td></td>
											</tr>
										</>
									)}
									<tr>
										<th>Last Seen</th>
										<td>{accountData.last_seen_date}</td>
										<td></td>
									</tr>
									<tr>
										<th>Signed Up On</th>
										<td>{accountData.signed_up_date}</td>
										<td></td>
									</tr>
								</tbody>
							</table>
						</div>

						{/* Mobile Card View */}
						<div className="d-md-none space-y-4">
							<AccountInfoCard
								label="Account Username"
								value={accountData.username}
							/>
							<AccountInfoCard
								label="Account Password"
								value={<em>hidden</em>}
								action={
									<a
										href="/account-password"
										className="text-blue-600 underline"
									>
										Change
									</a>
								}
							/>
							<AccountInfoCard
								label="Account Name"
								value={accountData.full_name}
							/>

							{accountData.is_group_with_account_rep && (
								<AccountInfoCard
									label="Account Representative"
									value={accountData.account_representative}
								/>
							)}

							{/* Email Addresses */}
							<Card className="border-light">
								<CardContent className="p-3">
									<h6 className="fw-bold mb-3">
										Email Addresses
									</h6>
									{accountData.has_email_addresses ? (
										<div className="space-y-3">
											{accountData.email_addresses.map(
												(email) => (
													<div
														key={email.id}
														className="border-bottom pb-3 mb-3 last:border-bottom-0 last:pb-0 last:mb-0"
													>
														<div className="fw-bold">
															{
																email.email_address
															}
														</div>
														{email.is_primary && (
															<div className="text-muted small">
																Primary email
																address
															</div>
														)}
														{!email.is_confirmed && (
															<div className="text-warning small">
																This address has
																not yet been
																confirmed!
																<br />
																<button
																	className="btn btn-link p-0 text-blue-600 underline small"
																	onClick={() =>
																		handleResendConfirmation(
																			email.id
																		)
																	}
																>
																	Resend
																	Confirmation
																</button>
															</div>
														)}
														<div className="mt-2 d-flex gap-2">
															{!email.is_primary && (
																<button
																	className="btn btn-outline-primary btn-sm min-h-[44px] touch-manipulation"
																	onClick={() =>
																		handleSetPrimary(
																			email.id
																		)
																	}
																>
																	Set Primary
																</button>
															)}
															{email.may_be_deleted && (
																<button
																	className="btn btn-outline-danger btn-sm min-h-[44px] touch-manipulation"
																	onClick={() =>
																		handleDeleteEmail(
																			email.id
																		)
																	}
																>
																	Delete
																</button>
															)}
														</div>
													</div>
												)
											)}
											<a
												href="/account-email"
												className="btn btn-outline-primary btn-sm min-h-[44px] touch-manipulation"
											>
												Add another email address
											</a>
										</div>
									) : (
										<div>
											<div className="text-muted mb-2">
												<em>None recorded</em>
											</div>
											<a
												href="/account-email"
												className="btn btn-outline-primary btn-sm min-h-[44px] touch-manipulation"
											>
												Add an email address
											</a>
										</div>
									)}
								</CardContent>
							</Card>

							<AccountInfoCard
								label="Telephone"
								value={
									accountData.telephone || (
										<em>None recorded</em>
									)
								}
							/>

							<AccountInfoCard
								label="Address"
								value={
									accountData.has_address ? (
										<div className="p-adr">
											{accountData.street1 && (
												<div className="p-street-address">
													{accountData.street1}
													{accountData.street2 && (
														<>
															<br />
															{
																accountData.street2
															}
														</>
													)}
												</div>
											)}
											<div>
												{accountData.suburb && (
													<span className="p-locality">
														{accountData.suburb}{" "}
													</span>
												)}
												{accountData.state && (
													<span className="p-region">
														{accountData.state}{" "}
													</span>
												)}
												{accountData.postal_code && (
													<span className="p-postal-code">
														{
															accountData.postal_code
														}
													</span>
												)}
											</div>
											{accountData.country && (
												<div className="p-country-name">
													{accountData.country}
												</div>
											)}
										</div>
									) : (
										<em>None recorded</em>
									)
								}
							/>

							<AccountInfoCard
								label="Security Question"
								value={
									<em>
										{accountData.has_security_qanda
											? "hidden"
											: "Not recorded"}
									</em>
								}
							/>
							<AccountInfoCard
								label="Account Type"
								value={accountData.account_type}
							/>

							{accountData.is_paying_customer && (
								<>
									<AccountInfoCard
										label="Account Renewal Date"
										value={accountData.renewal_date}
									/>
									<AccountInfoCard
										label="Account Renewal Amount"
										value={accountData.renewal_amount}
									/>
								</>
							)}

							<AccountInfoCard
								label="Last Seen"
								value={accountData.last_seen_date}
							/>
							<AccountInfoCard
								label="Signed Up On"
								value={accountData.signed_up_date}
							/>
						</div>
					</CardContent>
				</Card>

				{/* Action Buttons */}
				{accountData.is_account_editable && (
					<div
						className="btn-toolbar mt-3 d-flex flex-column flex-md-row gap-3"
						role="toolbar"
					>
						<div className="btn-group btn-group-lg flex-grow-1 flex-md-grow-0">
							<Button
								size="lg"
								className="min-h-[44px] touch-manipulation"
								onClick={() =>
									(window.location.href = "/account/edit")
								}
							>
								Edit Account
							</Button>
						</div>
						<div className="btn-group btn-group-lg">
							<Button
								variant="destructive"
								size="lg"
								className="min-h-[44px] touch-manipulation"
								onClick={() => setShowDeleteModal(true)}
							>
								<i className="fa-solid fa-trash fa-fw me-2"></i>
								Delete my account
							</Button>
						</div>
					</div>
				)}

				{/* Delete Confirmation Modal */}
				{showDeleteModal && (
					<DeleteConfirmationModal
						onConfirm={handleDeleteAccount}
						onCancel={() => setShowDeleteModal(false)}
					/>
				)}
			</main>
		</div>
	);
};

// Account Info Card Component for Mobile
const AccountInfoCard = ({
	label,
	value,
	action,
}: {
	label: string;
	value: React.ReactNode;
	action?: React.ReactNode;
}) => {
	return (
		<Card className="border-light">
			<CardContent className="p-3">
				<div className="d-flex justify-content-between align-items-start">
					<div className="flex-grow-1">
						<h6 className="fw-bold mb-1">{label}</h6>
						<div>{value}</div>
					</div>
					{action && <div className="ms-3">{action}</div>}
				</div>
			</CardContent>
		</Card>
	);
};

// Delete Confirmation Modal Component
const DeleteConfirmationModal = ({
	onConfirm,
	onCancel,
}: {
	onConfirm: () => void;
	onCancel: () => void;
}) => {
	return (
		<div
			className="modal show d-block"
			tabIndex={-1}
			style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
		>
			<div className="modal-dialog modal-dialog-centered">
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title">
							Confirm account deletion
						</h5>
						<button
							type="button"
							className="btn-close min-h-[44px] min-w-[44px] touch-manipulation"
							onClick={onCancel}
							aria-label="Close"
						></button>
					</div>
					<div className="modal-body">
						<p>Are you sure you want to delete your account?</p>
					</div>
					<div className="modal-footer">
						<Button
							variant="outline"
							className="min-h-[44px] touch-manipulation"
							onClick={onCancel}
						>
							Cancel
						</Button>
						<Button
							variant="destructive"
							className="min-h-[44px] touch-manipulation"
							onClick={onConfirm}
						>
							<i className="fa-solid fa-trash fa-fw me-2"></i>
							Delete
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AccountPage;
