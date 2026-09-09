import { useState } from "react";
import { Link } from "react-router";
import { useAdminUsers } from "@/features/admin";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { AdminSidebar } from "./components/AdminSidebar";

const AdminSearchUsersPage = () => {
	const [term, setTerm] = useState("");
	const [submitted, setSubmitted] = useState("");
	const { data, isLoading } = useAdminUsers();

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault();
		setSubmitted(term.trim());
	};

	const results =
		submitted === ""
			? []
			: (data?.results ?? []).filter((user) => {
					const needle = submitted.toLowerCase();
					const name = [user.first_name, user.last_name]
						.filter(Boolean)
						.join(" ");
					return (
						user.username.toLowerCase().includes(needle) ||
						user.email.toLowerCase().includes(needle) ||
						name.toLowerCase().includes(needle) ||
						user.roles.some((r) => r.toLowerCase().includes(needle))
					);
				});

	return (
		<div className="container mx-auto px-4 py-6">
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
				<main className="lg:col-span-3">
					<h1 className="text-2xl font-bold mb-4">Search Users</h1>

					<Card className="mb-4">
						<CardContent className="p-4">
							<form
								onSubmit={handleSearch}
								className="flex flex-col sm:flex-row gap-3 sm:items-end"
							>
								<div className="flex-grow">
									<label
										htmlFor="user-search"
										className="block mb-1 font-medium"
									>
										Search by name, email, or role
									</label>
									<Input
										id="user-search"
										type="search"
										className="min-h-[44px]"
										placeholder="Enter search terms..."
										value={term}
										onChange={(e) => setTerm(e.target.value)}
									/>
								</div>
								<Button
									type="submit"
									className="min-h-[44px]"
									disabled={isLoading || !term.trim()}
								>
									{isLoading ? "Loading..." : "Search"}
								</Button>
							</form>
						</CardContent>
					</Card>

					{submitted !== "" && (
						<>
							<p className="text-gray-600 mb-3">
								{results.length} user{results.length !== 1 ? "s" : ""} found
							</p>
							<div className="space-y-2">
								{results.map((user) => {
									const name = [user.first_name, user.last_name]
										.filter(Boolean)
										.join(" ");
									return (
										<Card key={user.id}>
											<CardContent className="p-3 flex justify-between items-center gap-3">
												<div>
													<div className="font-medium">
														{name || user.username}
													</div>
													<div className="text-sm text-gray-600 break-all">
														{user.email}
													</div>
												</div>
												<Button
													asChild
													variant="outline"
													size="sm"
													className="min-h-[44px] shrink-0"
												>
													<Link to={`/admin/users/${user.id}`}>View</Link>
												</Button>
											</CardContent>
										</Card>
									);
								})}
								{results.length === 0 && (
									<p className="text-gray-500 py-4">
										No users found matching your search.
									</p>
								)}
							</div>
						</>
					)}

					{submitted === "" && (
						<p className="text-gray-500 py-6">
							Enter search terms above to find users. You can search by name,
							email address, or role.
						</p>
					)}
				</main>

				<div className="lg:col-span-1">
					<AdminSidebar current="search-users" />
				</div>
			</div>
		</div>
	);
};

export default AdminSearchUsersPage;
