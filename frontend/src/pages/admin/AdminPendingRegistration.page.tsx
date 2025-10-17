import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

interface PendingUser {
	id: number;
	full_name: string;
	username: string;
	role_statement: string;
	email_confirmation_date: string;
}

const AdminPendingRegistrationPage = () => {
	const [selectedTasks, setSelectedTasks] = useState<{
		[key: number]: string;
	}>({});
	const [showDeleteModal, setShowDeleteModal] = useState<number | null>(null);

	// Mock data - in real app this would come from API
	const pendingUsers: PendingUser[] = [
		{
			id: 1,
			full_name: "Dr. Sarah Johnson",
			username: "sarah.johnson@university.edu",
			role_statement: "Full Specimen Access",
			email_confirmation_date: "15 December 2023",
		},
		{
			id: 2,
			full_name: "Mark Thompson",
			username: "mark.thompson@research.org",
			role_statement: "Basic Specimen Access",
			email_confirmation_date: "14 December 2023",
		},
	];

	const taskOptions = [
		{ value: "", label: "" },
		{
			value: "full-with-fee",
			label: "Accept Full Specimen Access (invoice)",
		},
		{ value: "full-free", label: "Accept Full Specimen Access (free)" },
		{
			value: "basic-with-fee",
			label: "Accept Basic Specimen Access (invoice)",
		},
		{ value: "basic-free", label: "Accept Basic Specimen Access (free)" },
		{
			value: "not-accepted-datafile",
			label: "Access Not Accepted (datafile delivery)",
		},
		{ value: "not-accepted", label: "Access Not Accepted" },
	];

	const handleTaskChange = (userId: number, task: string) => {
		setSelectedTasks((prev) => ({
			...prev,
			[userId]: task,
		}));
	};

	const handleProcessUser = (userId: number) => {
		const task = selectedTasks[userId];
		if (!task) {
			alert("Please select a task before processing.");
			return;
		}
		// In real app, this would make an API call
		console.log(`Processing user ${userId} with task: ${task}`);
	};

	const handleDeleteUser = (userId: number) => {
		// In real app, this would make an API call
		console.log(`Deleting user ${userId}`);
		setShowDeleteModal(null);
	};

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-9">
					<h2 className="mb-4">Pending Registrations</h2>

					{pendingUsers.length > 0 ? (
						<>
							{/* Instructions */}
							<div className="mb-4">
								<p>
									These users have signed up and subsequently
									confirmed their email address and are now{" "}
									<strong>awaiting our reply</strong> on their
									request for more access to FloraBase
									content.
								</p>

								<p>For each user, you need to determine:</p>

								<ol>
									<li>
										Whether they are permitted to have
										either Full or Basic Specimen access to
										FloraBase.
									</li>
									<li>
										If so, whether they must be charged for
										this. (If so, generate the invoice.)
									</li>
									<li>
										You are then ready to process these
										requests by choosing an option from each
										user's Task menu.
									</li>
								</ol>
							</div>

							{/* Pending Users */}
							<div className="accounts space-y-4">
								{pendingUsers.map((user) => (
									<Card key={user.id} className="account">
										<CardHeader>
											<CardTitle className="h3">
												{user.full_name} (
												{user.username})
											</CardTitle>
										</CardHeader>
										<CardContent>
											<p className="mb-4">
												User confirmed their request for{" "}
												{user.role_statement} on{" "}
												{user.email_confirmation_date}.
											</p>

											{/* Task Form */}
											<form
												onSubmit={(e) => {
													e.preventDefault();
													handleProcessUser(user.id);
												}}
												className="mb-4"
											>
												<div className="mb-3">
													<label
														className="form-label"
														htmlFor={`task${user.id}`}
													>
														Task
													</label>
													<select
														className="form-select min-h-[44px]"
														id={`task${user.id}`}
														value={
															selectedTasks[
																user.id
															] || ""
														}
														onChange={(e) =>
															handleTaskChange(
																user.id,
																e.target.value
															)
														}
													>
														{taskOptions.map(
															(option) => (
																<option
																	key={
																		option.value
																	}
																	value={
																		option.value
																	}
																>
																	{
																		option.label
																	}
																</option>
															)
														)}
													</select>
												</div>
												<Button
													type="submit"
													className="min-h-[44px] touch-manipulation"
												>
													Process
												</Button>
											</form>

											{/* Action Buttons */}
											<div className="btn-group flex flex-wrap gap-2 sm:gap-0">
												<Button
													variant="outline"
													className="min-h-[44px] touch-manipulation"
													onClick={() =>
														(window.location.href = `/admin/users/${user.id}`)
													}
												>
													<i className="fa-solid fa-user fa-fw me-2"></i>
													Show
												</Button>
												<Button
													variant="destructive"
													className="min-h-[44px] touch-manipulation"
													onClick={() =>
														setShowDeleteModal(
															user.id
														)
													}
												>
													<i className="fa-solid fa-trash fa-fw me-2"></i>
													Delete
												</Button>
											</div>
										</CardContent>
									</Card>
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
										There are no users awaiting our reply.
									</AlertDescription>
								</div>
							</div>
						</Alert>
					)}

					{/* Delete Confirmation Modal */}
					{showDeleteModal && (
						<DeleteConfirmationModal
							user={
								pendingUsers.find(
									(u) => u.id === showDeleteModal
								)!
							}
							onConfirm={() => handleDeleteUser(showDeleteModal)}
							onCancel={() => setShowDeleteModal(null)}
						/>
					)}
				</main>

				{/* Sidebar */}
				<div className="col-lg-3">
					<AdminSidebar currentPage="pending-registration" />
				</div>
			</div>
		</div>
	);
};

// Delete Confirmation Modal Component
const DeleteConfirmationModal = ({
	user,
	onConfirm,
	onCancel,
}: {
	user: PendingUser;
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
						<h4 className="modal-title">
							Confirm account deletion
						</h4>
						<button
							type="button"
							className="btn-close min-h-[44px] min-w-[44px] touch-manipulation"
							onClick={onCancel}
							aria-label="Close"
						></button>
					</div>
					<div className="modal-body">
						<p>
							Are you sure you want to delete this user's account?
						</p>
					</div>
					<div className="modal-footer">
						<Button
							variant="outline"
							className="min-h-[44px] touch-manipulation"
							onClick={onCancel}
						>
							<i className="fa-solid fa-undo fa-fw me-2"></i>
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

// Admin Sidebar Component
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

export default AdminPendingRegistrationPage;
