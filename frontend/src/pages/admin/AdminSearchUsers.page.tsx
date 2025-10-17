import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";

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
	registration_date: string;
	last_login?: string;
}

const AdminSearchUsersPage = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [searchResults, setSearchResults] = useState<User[]>([]);
	const [hasSearched, setHasSearched] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	// Mock data - in real app this would come from API
	const allUsers: User[] = [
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
			registration_date: "15 January 2023",
			last_login: "10 December 2023",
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
			registration_date: "22 March 2022",
			last_login: "14 December 2023",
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
			registration_date: "5 July 2021",
			last_login: "30 November 2023",
		},
		{
			id: 4,
			given_name: "Sarah",
			surname: "Johnson",
			username: "sarah.johnson@botanist.com",
			is_group: false,
			is_enabled: true,
			needs_renewal: false,
			roles_list: ["Botanist", "Researcher"],
			full_name: "Sarah Johnson",
			is_account_editable: true,
			registration_date: "12 September 2023",
			last_login: "16 December 2023",
		},
	];

	const handleSearch = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!searchQuery.trim()) return;

		setIsLoading(true);
		setHasSearched(true);

		// Simulate API call
		setTimeout(() => {
			const results = allUsers.filter(
				(user) =>
					user.full_name
						.toLowerCase()
						.includes(searchQuery.toLowerCase()) ||
					user.username
						.toLowerCase()
						.includes(searchQuery.toLowerCase()) ||
					(user.company_or_group_name &&
						user.company_or_group_name
							.toLowerCase()
							.includes(searchQuery.toLowerCase())) ||
					user.roles_list.some((role) =>
						role.toLowerCase().includes(searchQuery.toLowerCase())
					)
			);
			setSearchResults(results);
			setIsLoading(false);
		}, 500);
	};

	const clearSearch = () => {
		setSearchQuery("");
		setSearchResults([]);
		setHasSearched(false);
	};

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-9">
					<h2 className="mb-4">Search Users</h2>

					{/* Search Form */}
					<Card className="mb-4">
						<CardContent className="p-4">
							<form onSubmit={handleSearch}>
								<div className="row g-3 align-items-end">
									<div className="col-12 col-md-8">
										<label
											htmlFor="search"
											className="form-label"
										>
											Search by name, email, company, or
											role
										</label>
										<Input
											id="search"
											type="text"
											className="min-h-[44px]"
											placeholder="Enter search terms..."
											value={searchQuery}
											onChange={(e) =>
												setSearchQuery(e.target.value)
											}
										/>
									</div>
									<div className="col-12 col-md-4">
										<div className="d-flex gap-2">
											<Button
												type="submit"
												className="min-h-[44px] touch-manipulation flex-grow-1"
												disabled={
													isLoading ||
													!searchQuery.trim()
												}
											>
												{isLoading
													? "Searching..."
													: "Search"}
											</Button>
											<Button
												type="button"
												variant="outline"
												className="min-h-[44px] touch-manipulation"
												onClick={clearSearch}
											>
												Clear
											</Button>
										</div>
									</div>
								</div>
							</form>
						</CardContent>
					</Card>

					{/* Search Results */}
					{hasSearched && (
						<>
							<div className="d-flex justify-content-between align-items-center mb-3">
								<h3 className="h4 mb-0">Search Results</h3>
								<span className="text-muted">
									{searchResults.length} user
									{searchResults.length !== 1 ? "s" : ""}{" "}
									found
								</span>
							</div>

							{searchResults.length > 0 ? (
								<>
									{/* Desktop Table View */}
									<div className="d-none d-md-block">
										<div className="table-responsive">
											<table className="table">
												<thead>
													<tr>
														<th>Name</th>
														<th>Username</th>
														<th>Roles</th>
														<th>Status</th>
														<th>Registration</th>
														<th>Last Login</th>
														<th>Actions</th>
													</tr>
												</thead>
												<tbody>
													{searchResults.map(
														(user) => (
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
																</td>
																<td
																	style={{
																		wordWrap:
																			"break-word",
																		maxWidth:
																			"200px",
																	}}
																>
																	{
																		user.username
																	}
																</td>
																<td>
																	{user
																		.roles_list
																		.length >
																	0 ? (
																		user.roles_list.map(
																			(
																				role
																			) => (
																				<span
																					key={
																						role
																					}
																					className="badge bg-secondary me-1"
																				>
																					{
																						role
																					}
																				</span>
																			)
																		)
																	) : (
																		<em>
																			None
																		</em>
																	)}
																</td>
																<td>
																	<span
																		className={`badge ${
																			user.is_enabled
																				? "bg-success"
																				: "bg-secondary"
																		}`}
																	>
																		{user.is_enabled
																			? "Active"
																			: "Disabled"}
																	</span>
																	{user.needs_renewal && (
																		<>
																			<br />
																			<span className="badge bg-warning">
																				Renewal
																				Due
																			</span>
																		</>
																	)}
																</td>
																<td>
																	{
																		user.registration_date
																	}
																</td>
																<td>
																	{user.last_login ||
																		"Never"}
																</td>
																<td>
																	<Button
																		variant="outline"
																		size="sm"
																		className="min-h-[44px] touch-manipulation"
																		onClick={() =>
																			(window.location.href = `/admin/users/${user.id}`)
																		}
																	>
																		<i className="fa-solid fa-user fa-fw"></i>
																	</Button>
																</td>
															</tr>
														)
													)}
												</tbody>
											</table>
										</div>
									</div>

									{/* Mobile Card View */}
									<div className="d-md-none">
										<div className="space-y-3">
											{searchResults.map((user) => (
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
																	{
																		user.username
																	}
																</p>
																<div className="mb-2">
																	{user
																		.roles_list
																		.length >
																	0 ? (
																		user.roles_list.map(
																			(
																				role
																			) => (
																				<span
																					key={
																						role
																					}
																					className="badge bg-secondary me-1"
																				>
																					{
																						role
																					}
																				</span>
																			)
																		)
																	) : (
																		<em className="text-muted">
																			No
																			roles
																		</em>
																	)}
																</div>
																<div className="mb-2">
																	<span
																		className={`badge ${
																			user.is_enabled
																				? "bg-success"
																				: "bg-secondary"
																		} me-1`}
																	>
																		{user.is_enabled
																			? "Active"
																			: "Disabled"}
																	</span>
																	{user.needs_renewal && (
																		<span className="badge bg-warning">
																			Renewal
																			Due
																		</span>
																	)}
																</div>
																<div className="small text-muted">
																	<div>
																		Registered:{" "}
																		{
																			user.registration_date
																		}
																	</div>
																	<div>
																		Last
																		login:{" "}
																		{user.last_login ||
																			"Never"}
																	</div>
																</div>
															</div>
														</div>
														<Button
															variant="outline"
															className="w-100 min-h-[44px] touch-manipulation"
															onClick={() =>
																(window.location.href = `/admin/users/${user.id}`)
															}
														>
															<i className="fa-solid fa-user fa-fw me-2"></i>
															View User Details
														</Button>
													</CardContent>
												</Card>
											))}
										</div>
									</div>
								</>
							) : (
								<div className="text-center py-5">
									<p className="text-muted">
										No users found matching your search
										criteria.
									</p>
									<p className="text-muted">
										Try different search terms or browse all
										users.
									</p>
								</div>
							)}
						</>
					)}

					{!hasSearched && (
						<div className="text-center py-5">
							<i className="fa-solid fa-search fa-3x text-muted mb-3"></i>
							<p className="text-muted">
								Enter search terms above to find users.
							</p>
							<p className="text-muted">
								You can search by name, email address, company
								name, or user role.
							</p>
						</div>
					)}
				</main>

				{/* Sidebar */}
				<div className="col-lg-3">
					<AdminSidebar currentPage="search-users" />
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

export default AdminSearchUsersPage;
