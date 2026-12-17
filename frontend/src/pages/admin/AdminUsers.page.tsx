import { useSearchParams } from "react-router";
import {
	AdminSidebar,
	UserTable,
	useAdminUserLetters,
	useAdminUsers,
} from "@/features/admin";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import {
	ResultPageNav,
	type PageNav,
} from "@/shared/components/navigation/ResultPageNav";

/** The letters users are filed under, linking to each letter's list. */
const letterNav = (letters: string[], current: string): PageNav => ({
	previous: null,
	next: null,
	items: letters.map((letter) => ({
		text: letter.toUpperCase(),
		link: `/admin/users?letter=${letter}`,
		active: letter === current,
	})),
});

/** Every account filed under one letter, the first letter by default. */
const AdminUsersPage = () => {
	const [params] = useSearchParams();
	const { data: letters } = useAdminUserLetters();
	const lowered = letters?.map((letter) => letter.toLowerCase()) ?? [];
	const letter = params.get("letter")?.toLowerCase() || lowered[0] || "";
	const { data, isSuccess } = useAdminUsers({ letter });
	const users = data?.results ?? [];
	const nav = letterNav(lowered, letter);

	if (isSuccess && users.length === 0) {
		return (
			<PageLayout
				preamble={
					<Preamble>
						<PageTitle>Nothing Found</PageTitle>
					</Preamble>
				}
			>
				<WarningAlert>
					<p>
						Nothing was found for your search. Please try again with different
						terms.
					</p>
				</WarningAlert>
			</PageLayout>
		);
	}

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>User Administration</PageTitle>
				</Preamble>
			}
			sidebar={<AdminSidebar active="users" />}
		>
			<div className="mt-4">
				<ResultPageNav nav={nav} label="Users page navigation" />
			</div>
			{users.length > 0 && <UserTable users={users} />}
			<div className="mt-4">
				<ResultPageNav nav={nav} label="Users page navigation, end of list" />
			</div>
		</PageLayout>
	);
};

export default AdminUsersPage;
