import { Link } from "react-router";
import { Card, CardContent } from "@/shared/components/ui/card";

type AdminPage =
	| "dashboard"
	| "users"
	| "pending-registration"
	| "renewals"
	| "search-users";

const items: { key: AdminPage; to: string; label: string }[] = [
	{ key: "dashboard", to: "/admin", label: "Dashboard" },
	{ key: "users", to: "/admin/users", label: "Manage Users" },
	{
		key: "pending-registration",
		to: "/admin/pending-registration",
		label: "Pending Registrations",
	},
	{ key: "renewals", to: "/admin/renewals", label: "Renewals" },
	{ key: "search-users", to: "/admin/search-users", label: "Search Users" },
];

/** Shared navigation for the admin area. */
export const AdminSidebar = ({ current }: { current?: AdminPage }) => (
	<Card>
		<CardContent className="p-4">
			<h2 className="font-semibold mb-3">Admin Tools</h2>
			<nav className="flex flex-col">
				{items.map((item) => (
					<Link
						key={item.key}
						to={item.to}
						className={`min-h-[44px] flex items-center px-2 rounded ${
							current === item.key
								? "bg-gray-100 font-medium"
								: "hover:bg-gray-50"
						}`}
					>
						{item.label}
					</Link>
				))}
			</nav>
		</CardContent>
	</Card>
);
