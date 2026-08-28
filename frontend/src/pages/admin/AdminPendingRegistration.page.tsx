import { Link } from "react-router";
import { usePendingRegistrations } from "@/features/admin";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { AdminSidebar } from "./components/AdminSidebar";

// Accounts awaiting an access decision. Processing actions (accept/reject with
// or without an invoice) are handled by the backend; the controls are wired up
// alongside the auth work.

const AdminPendingRegistrationPage = () => {
	const { data, isLoading, isError } = usePendingRegistrations();
	const pending = data?.results ?? [];

	return (
		<div className="container mx-auto px-4 py-6">
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
				<main className="lg:col-span-3">
					<h1 className="text-2xl font-bold mb-4">
						Pending Registrations
					</h1>

					{isLoading && <p className="text-gray-500 py-6">Loading...</p>}
					{isError && (
						<p className="text-red-600 py-6">Unable to load registrations.</p>
					)}

					{!isLoading && !isError && pending.length === 0 && (
						<Alert>
							<AlertDescription>
								There are no users awaiting a reply.
							</AlertDescription>
						</Alert>
					)}

					<div className="space-y-4">
						{pending.map((user) => {
							const name = [user.first_name, user.last_name]
								.filter(Boolean)
								.join(" ");
							return (
								<Card key={user.id}>
									<CardHeader>
										<CardTitle>
											{name || user.username} ({user.email})
										</CardTitle>
									</CardHeader>
									<CardContent className="flex flex-wrap gap-2">
										<Button asChild variant="outline" className="min-h-[44px]">
											<Link to={`/admin/users/${user.id}`}>View</Link>
										</Button>
									</CardContent>
								</Card>
							);
						})}
					</div>
				</main>

				<div className="lg:col-span-1">
					<AdminSidebar current="pending-registration" />
				</div>
			</div>
		</div>
	);
};

export default AdminPendingRegistrationPage;
