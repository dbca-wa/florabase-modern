import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";

interface User {
	id: number;
	given_name: string;
	surname: string;
	username: string;
	company_or_group_name?: string;
	is_group: boolean;
	is_enabled: boolean;
	needs_renewal: boolean;
	renewal_date?: string;
	roles_list: string[];
	full_name: string;
	is_account_editable: boolean;
}

const AdminUsersPage = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [activeLetter, setActiveLetter] = useState("A");
	const [showDeleteModal, setShowDeleteModal] = useState<number | null>(null);

	// Mock data - in real app this would come from API
	const users: User[] = [
		{
			id: 1,
			given_name: "John",
			surname: "Smith",
			username: "john.smith@example.com",
			is_group: false,
			is_enabled: true,
			needs_renewal: false,
			roles_list: ["User", "Researcher"],
			full_name: "John Smith",
			is_account_editable: true,
		},
		{
			id: 2,
			given_name: "Jane",
			surname: "Doe",
			username: "jane.doe@university.edu",
			is_group: false,
			is_enabled: true,
			needs_renewal: true,
			renewal_date: "15 December 2023",
			roles_list: ["Admin"],
			full_name: "Jane Doe",
			is_account_editable: true,
		},
		{
			id: 3,
			given_name: "Bob",
			surname: "Wilson",
			username: "bob.wilson@research.org",
			company_or_group_name: "Western Research Institute",
			is_group: true,
			is_enabled: false,
			needs_renewal: false,
			roles_list: [],
			full_name: "Bob Wilson",
			is_account_editable: true,
		},
	];

	// Alphabet navigation
	const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

	const filteredUsers = users.filter((user) => {
		const matchesSearch =
			searchQuery === "" ||
			user.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			user.username.toLowerCase().includes(searchQuery.toLowerCase());
		const matchesLetter = user.surname
			.toUpperCase()
			.startsWith(activeLetter);
		return matchesSearch && matchesLetter;
	});

	const handleDeleteUser = (userId: number) => {
		// In real app, this would make an API call
		console.log(`Deleting user ${userId}`);
		setShowDeleteModal(null);
	};

	const handleToggleEnabled = (userId: number) => {
		// In real app, this would make an API call
		console.log(`Toggling enabled status for user ${userId}`);
	};

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-9">
					{/* Search Section */}
					<div className="mb-4">
						<div className="row g-3">
							<div className="col-12 col-md-6">
								<Input
									type="text"
									placeholder="Search users..."
									className="min-h-[44px]"
									value={searchQuery}
									onChange={(e) =>
										setSearchQuery(e.target.value)
									}
								/>
							</div>
							<div className="col-12 col-md-6">
								<Button
									className="min-h-[44px] touch-manipulation"
									onClick={() => setSearchQuery("")}
								>
									Clear Search
								</Button>
							</div>
						</div>
						{searchQuery && (
							<p className="small text-muted mt-2">
								Searching for "{searchQuery}".
							</p>
						)}
					</div>

					{/* Alphabet Navigation */}
					<nav
						className="mt-3 mb-4"
						aria-label="Users page navigation"
					>
						<div className="d-flex flex-wrap gap-1">
							{alphabet.map((letter) => (
								<Button
									key={letter}
									variant={
										activeLetter === letter
											? "default"
											: "outline"
									}
									size="sm"
									className="min-h-[44px] min-w-[44px] touch-manipulation"
									onClick={() => setActiveLetter(letter)}
								>
									{letter}
								</Button>
							))}
						</div>
					</nav>

					{/* Users Table - Desktop */}
					<div className="d-none d-md-block">
						{filteredUsers.length > 0 ? (
							<div className="table-responsive">
								<table className="table">
									<thead>
										<tr>
											<th className="text-left">Name</th>
											<th className="text-left">
												Username
											</th>
											<th className="text-left">Role</th>
											<th className="text-left">
												Manage
											</th>
										</tr>
									</thead>
									<tbody>
										{filteredUsers.map((user) => (
											<tr
												key={user.id}
												className={`${
													!user.is_enabled
														? "table-secondary"
														: ""
												} ${
													user.needs_renewal
														? "table-warning"
														: ""
												}`}
												title={
													user.needs_renewal
														? `This account needed renewal on ${user.renewal_date}`
														: undefined
												}
											>
												<td>
													{user.is_group ? (
														<>
															<strong>
																{
																	user.company_or_group_name
																}
															</strong>
															{user.surname && (
																<>
																	<br />
																	Rep:{" "}
																	{
																		user.given_name
																	}{" "}
																	<strong>
																		{
																			user.surname
																		}
																	</strong>
																</>
															)}
														</>
													) : (
														<>
															{user.given_name}{" "}
															<strong>
																{user.surname}
															</strong>
														</>
													)}
												</td>
												<td
													style={{
														wordWrap: "break-word",
														maxWidth: "200px",
													}}
												>
													{user.username}
												</td>
												<td>
													{user.roles_list.length >
													0 ? (
														user.roles_list.map(
															(role) => (
																<span
																	key={role}
																	className="badge bg-secondary me-1"
																>
																	{role}
																</span>
															)
														)
													) : (
														<em>None</em>
													)}
												</td>
												<td>
													<UserActions
														user={user}
														onDelete={() =>
															setShowDeleteModal(
																user.id
															)
														}
														onToggleEnabled={() =>
															handleToggleEnabled(
																user.id
															)
														}
													/>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						) : (
							<p className="text-muted">No users found.</p>
						)}
					</div>

					{/* Users Cards - Mobile */}
					<div className="d-md-none">
						{filteredUsers.length > 0 ? (
							<div className="space-y-3">
								{filteredUsers.map((user) => (
									<Card
										key={user.id}
										className={`${
											!user.is_enabled
												? "bg-gray-100"
												: ""
										} ${
											user.needs_renewal
												? "border-warning"
												: ""
										}`}
									>
										<CardContent className="p-4">
											<div className="d-flex justify-content-between align-items-start mb-3">
												<div className="flex-grow-1">
													<h5 className="mb-1">
														{user.is_group ? (
															<>
																<strong>
																	{
																		user.company_or_group_name
																	}
																</strong>
																{user.surname && (
																	<>
																		<br />
																		<small>
																			Rep:{" "}
																			{
																				user.given_name
																			}{" "}
																			<strong>
																				{
																					user.surname
																				}
																			</strong>
																		</small>
																	</>
																)}
															</>
														) : (
															<>
																{
																	user.given_name
																}{" "}
																<strong>
																	{
																		user.surname
																	}
																</strong>
															</>
														)}
													</h5>
													<p
														className="text-muted small mb-2"
														style={{
															wordBreak:
																"break-all",
														}}
													>
														{user.username}
													</p>
													<div className="mb-2">
														{user.roles_list
															.length > 0 ? (
															user.roles_list.map(
																(role) => (
																	<span
																		key={
																			role
																		}
																		className="badge bg-secondary me-1"
																	>
																		{role}
																	</span>
																)
															)
														) : (
															<em className="text-muted">
																No roles
															</em>
														)}
													</div>
													{user.needs_renewal && (
														<div className="alert alert-warning py-1 px-2 small mb-2">
															Renewal needed:{" "}
															{user.renewal_date}
														</div>
													)}
												</div>
											</div>
											<UserActions
												user={user}
												onDelete={() =>
													setShowDeleteModal(user.id)
												}
												onToggleEnabled={() =>
													handleToggleEnabled(user.id)
												}
												isMobile={true}
											/>
										</CardContent>
									</Card>
								))}
							</div>
						) : (
							<p className="text-muted">No users found.</p>
						)}
					</div>

					{/* Delete Confirmation Modal */}
					{showDeleteModal && (
						<DeleteConfirmationModal
							user={
								filteredUsers.find(
									(u) => u.id === showDeleteModal
								)!
							}
							onConfirm={() => handleDeleteUser(showDeleteModal)}
							onCancel={() => setShowDeleteModal(null)}
							onToggleEnabled={() =>
								handleToggleEnabled(showDeleteModal)
							}
						/>
					)}
				</main>

				{/* Sidebar */}
				<div className="col-lg-3">
					<AdminSidebar />
				</div>
			</div>
		</div>
	);
};

// User Actions Component
const UserActions = ({
	user,
	onDelete,
	onToggleEnabled,
	isMobile = false,
}: {
	user: User;
	onDelete: () => void;
	onToggleEnabled: () => void;
	isMobile?: boolean;
}) => {
	const [showDropdown, setShowDropdown] = useState(false);

	return (
		<div className={`btn-group ${isMobile ? "w-100" : ""}`} role="group">
			<Button
				variant="outline"
				size="sm"
				className="min-h-[44px] touch-manipulation"
				onClick={() =>
					(window.location.href = `/admin/users/${user.id}`)
				}
				title={`Display the account of ${user.full_name}`}
			>
				<i className="fa-solid fa-user fa-fw"></i>
				{isMobile && <span className="ms-2">View</span>}
			</Button>

			{user.is_account_editable && (
				<div className="position-relative">
					<Button
						variant="outline"
						size="sm"
						className="min-h-[44px] touch-manipulation dropdown-toggle"
						onClick={() => setShowDropdown(!showDropdown)}
					>
						{isMobile && "Actions"}
					</Button>

					{showDropdown && (
						<div
							className="dropdown-menu show position-absolute"
							style={{ zIndex: 1000 }}
						>
							<a
								className="dropdown-item fb-btn-pad min-h-[44px] d-flex align-items-center"
								href={`/admin/users/edit/${user.id}`}
								title={`Edit the account of ${user.full_name}`}
							>
								<i className="fa-solid fa-pencil fa-fw me-2"></i>{" "}
								Edit
							</a>
							<button
								className="dropdown-item text-warning fb-btn-pad min-h-[44px] d-flex align-items-center"
								onClick={() => {
									onToggleEnabled();
									setShowDropdown(false);
								}}
								title={`${
									user.is_enabled ? "Disable" : "Enable"
								} the account of ${user.full_name}`}
							>
								<i
									className={`fa-solid fa-toggle-${
										user.is_enabled ? "off" : "on"
									} fa-fw me-2`}
								></i>
								{user.is_enabled ? "Disable" : "Enable"}
							</button>
							<div className="dropdown-divider"></div>
							<button
								className="dropdown-item text-danger fb-btn-pad min-h-[44px] d-flex align-items-center"
								onClick={() => {
									onDelete();
									setShowDropdown(false);
								}}
								title={`Delete the account of ${user.full_name}`}
							>
								<i className="fa-solid fa-trash fa-fw me-2"></i>{" "}
								Delete
							</button>
						</div>
					)}
				</div>
			)}
		</div>
	);
};

// Delete Confirmation Modal Component
const DeleteConfirmationModal = ({
	user,
	onConfirm,
	onCancel,
	onToggleEnabled,
}: {
	user: User;
	onConfirm: () => void;
	onCancel: () => void;
	onToggleEnabled: () => void;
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
							Are you sure you want to delete{" "}
							<strong>{user.full_name}'s</strong> account?
							{user.is_enabled ? (
								<>
									{" "}
									In most cases, you should instead{" "}
									<strong>disable</strong> the account, so
									that it may be re-enabled later.
								</>
							) : (
								<>
									{" "}
									This account is already{" "}
									<strong>disabled</strong>.
								</>
							)}
						</p>
					</div>
					<div className="modal-footer">
						<Button
							variant="outline"
							className="min-h-[44px] touch-manipulation"
							onClick={onCancel}
						>
							Cancel
						</Button>
						{user.is_enabled && (
							<Button
								variant="outline"
								className="min-h-[44px] touch-manipulation text-warning border-warning"
								onClick={() => {
									onToggleEnabled();
									onCancel();
								}}
							>
								Disable
							</Button>
						)}
						<Button
							variant="destructive"
							className="min-h-[44px] touch-manipulation"
							onClick={onConfirm}
						>
							Delete
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
};

// Admin Sidebar Component
const AdminSidebar = () => {
	return (
		<Card className="mt-5 mt-lg-0">
			<CardContent className="p-4">
				<h5 className="mb-3">Admin Tools</h5>
				<div className="list-group list-group-flush">
					<a
						href="/admin"
						className="list-group-item list-group-item-action min-h-[44px] d-flex align-items-center"
					>
						<i className="fa-solid fa-dashboard fa-fw me-2"></i>
						Dashboard
					</a>
					<a
						href="/admin/users"
						className="list-group-item list-group-item-action active min-h-[44px] d-flex align-items-center"
					>
						<i className="fa-solid fa-users fa-fw me-2"></i>
						Manage Users
					</a>
					<a
						href="/admin/pending-registration"
						className="list-group-item list-group-item-action min-h-[44px] d-flex align-items-center"
					>
						<i className="fa-solid fa-user-plus fa-fw me-2"></i>
						Pending Registrations
					</a>
					<a
						href="/admin/renewals"
						className="list-group-item list-group-item-action min-h-[44px] d-flex align-items-center"
					>
						<i className="fa-solid fa-calendar-check fa-fw me-2"></i>
						Renewals
					</a>
					<a
						href="/admin/search-users"
						className="list-group-item list-group-item-action min-h-[44px] d-flex align-items-center"
					>
						<i className="fa-solid fa-search fa-fw me-2"></i>
						Search Users
					</a>
				</div>
			</CardContent>
		</Card>
	);
};

export default AdminUsersPage;
