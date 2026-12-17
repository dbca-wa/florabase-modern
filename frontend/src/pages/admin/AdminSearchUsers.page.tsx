import { useSearchParams } from "react-router";
import {
	AdminSidebar,
	UserTable,
	searchPrelude,
	useAdminUserSearch,
} from "@/features/admin";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** Accounts matching every word of the search. */
const AdminSearchUsersPage = () => {
	const [params] = useSearchParams();
	const q = params.get("q") ?? "";
	const blank = q.trim() === "";
	const { data } = useAdminUserSearch(q);
	const users = data?.results ?? [];

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>User Search</PageTitle>
				</Preamble>
			}
			sidebar={<AdminSidebar key={q} q={q} />}
		>
			{blank && (
				<WarningAlert>
					<p>You must provide at least one search term!</p>
				</WarningAlert>
			)}
			{data && (
				<p className="text-[0.875em] text-fb-muted">
					{searchPrelude(data.count, q)} “{q}”.
				</p>
			)}
			{users.length > 0 && <UserTable users={users} />}
		</PageLayout>
	);
};

export default AdminSearchUsersPage;
