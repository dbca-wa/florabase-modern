import { useParams, Link } from "react-router";
import { useAdminUser } from "@/features/admin";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { AdminSidebar } from "./components/AdminSidebar";

// Read-only view of a single account. Editing and account actions are handled
// alongside the auth work; this presents the account details.

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
	<div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b py-3 last:border-b-0">
		<span className="font-medium text-gray-700">{label}</span>
		<span className="sm:text-right">{value}</span>
	</div>
);

const AdminUserDetailPage = () => {
	const { id } = useParams<{ id: string }>();
	const { data: user, isLoading, isError } = useAdminUser(id);

	return (
		<div className="container mx-auto px-4 py-6">
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
				<main className="lg:col-span-3 space-y-4">
					<div className="flex items-center justify-between gap-3">
						<h1 className="text-2xl font-bold">User Account</h1>
						<Button asChild variant="outline" className="min-h-[44px]">
							<Link to="/admin/users">Back to Users</Link>
						</Button>
					</div>

					{isLoading && <p className="text-gray-500 py-6">Loading account...</p>}
					{isError && (
						<p className="text-red-600 py-6">
							This account could not be found.
						</p>
					)}

					{user && (
						<Card>
							<CardHeader>
								<CardTitle>
									{[user.first_name, user.last_name]
										.filter(Boolean)
										.join(" ") || user.username}
								</CardTitle>
							</CardHeader>
							<CardContent>
								<Row label="Username" value={user.username} />
								<Row label="Email" value={user.email} />
								<Row
									label="Roles"
									value={
										user.roles.length > 0 ? (
											<span className="flex flex-wrap gap-1 sm:justify-end">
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
										)
									}
								/>
								{user.subscription && (
									<>
										<Row
											label="Subscription"
											value={
												user.subscription.is_active
													? "Active"
													: "Inactive"
											}
										/>
										{user.subscription.expires_at && (
											<Row
												label="Expires"
												value={user.subscription.expires_at}
											/>
										)}
									</>
								)}
							</CardContent>
						</Card>
					)}
				</main>

				<div className="lg:col-span-1">
					<AdminSidebar current="users" />
				</div>
			</div>
		</div>
	);
};

export default AdminUserDetailPage;
