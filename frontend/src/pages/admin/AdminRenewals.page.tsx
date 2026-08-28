import { Link } from "react-router";
import { useRenewals } from "@/features/admin";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { AdminSidebar } from "./components/AdminSidebar";

// Accounts due for renewal. Renewal/notice/cancel actions are handled by the
// backend; the controls are wired up alongside the auth work.

const AdminRenewalsPage = () => {
	const { data, isLoading, isError } = useRenewals();
	const renewals = data?.results ?? [];

	return (
		<div className="container mx-auto px-4 py-6">
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
				<main className="lg:col-span-3">
					<h1 className="text-2xl font-bold mb-4">Account Renewals</h1>

					{isLoading && <p className="text-gray-500 py-6">Loading...</p>}
					{isError && (
						<p className="text-red-600 py-6">Unable to load renewals.</p>
					)}

					{!isLoading && !isError && renewals.length === 0 && (
						<Alert>
							<AlertDescription>
								There are no accounts needing renewal.
							</AlertDescription>
						</Alert>
					)}

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						{renewals.map((user) => {
							const name = [user.first_name, user.last_name]
								.filter(Boolean)
								.join(" ");
							return (
								<Card key={user.id} className="h-full">
									<CardHeader>
										<CardTitle className="text-lg">
											{name || user.username}
										</CardTitle>
									</CardHeader>
									<CardContent>
										{user.subscription?.expires_at && (
											<p className="text-gray-700 mb-4">
												Account expires on{" "}
												{user.subscription.expires_at}.
											</p>
										)}
										<Button
											asChild
											variant="outline"
											className="w-full min-h-[44px]"
										>
											<Link to={`/admin/users/${user.id}`}>View</Link>
										</Button>
									</CardContent>
								</Card>
							);
						})}
					</div>
				</main>

				<div className="lg:col-span-1">
					<AdminSidebar current="renewals" />
				</div>
			</div>
		</div>
	);
};

export default AdminRenewalsPage;
