import { useState } from "react";
import { Link } from "react-router";
import { useAdminUsers } from "@/features/admin";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { AdminSidebar } from "./components/AdminSidebar";

// Administration of user accounts. Access is restricted to admin/manager roles
// in the auth layer; this page assumes the caller is authorised.

const AdminUsersPage = () => {
	const [search, setSearch] = useState("");
	const { data, isLoading, isError } = useAdminUsers();

	const users = (data?.results ?? []).filter((user) => {
		if (search === "") return true;
		const term = search.toLowerCase();
		const name = [user.first_name, user.last_name].filter(Boolean).join(" ");
		return (
			user.username.toLowerCase().includes(term) ||
			user.email.toLowerCase().includes(term) ||
			name.toLowerCase().includes(term)
		);
	});

	return (
		<div className="container mx-auto px-4 py-6">
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
				<main className="lg:col-span-3">
					<h1 className="text-2xl font-bold mb-4">Manage Users</h1>

					<div className="flex flex-col sm:flex-row gap-3 mb-4">
						<Input
							type="search"
							placeholder="Search users..."
							className="min-h-[44px]"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						<Button
							variant="outline"
							className="min-h-[44px]"
							onClick={() => setSearch("")}
						>
							Clear
						</Button>
					</div>

					{isLoading && <p className="text-gray-500 py-6">Loading users...</p>}
					{isError && (
						<p className="text-red-600 py-6">Unable to load users.</p>
					)}

					{!isLoading && !isError && (
						<div className="overflow-x-auto">
							<table className="w-full text-left border-collapse">
								<thead>
									<tr className="border-b">
										<th className="py-2 pr-4">Name</th>
										<th className="py-2 pr-4">Username</th>
										<th className="py-2 pr-4">Roles</th>
										<th className="py-2 pr-4">Manage</th>
									</tr>
								</thead>
								<tbody>
									{users.map((user) => {
										const name = [user.first_name, user.last_name]
											.filter(Boolean)
											.join(" ");
										return (
											<tr key={user.id} className="border-b">
												<td className="py-2 pr-4">{name || "-"}</td>
												<td className="py-2 pr-4">{user.username}</td>
												<td className="py-2 pr-4">
													{user.roles.length > 0 ? (
														<span className="flex flex-wrap gap-1">
															{user.roles.map((role) => (
																<span
																	key={role}
																	className="inline-block rounded bg-gray-100 px-2 py-0.5 text-xs"
																>
																	{role}
																</span>
															))}
														</span>
													) : (
														<em className="text-gray-500">None</em>
													)}
												</td>
												<td className="py-2 pr-4">
													<Button
														asChild
														variant="outline"
														size="sm"
														className="min-h-[44px]"
													>
														<Link to={`/admin/users/${user.id}`}>
															View
														</Link>
													</Button>
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
							{users.length === 0 && (
								<p className="text-gray-500 py-6">No users found.</p>
							)}
						</div>
					)}
				</main>

				<div className="lg:col-span-1">
					<AdminSidebar current="users" />
				</div>
			</div>
		</div>
	);
};

export default AdminUsersPage;
