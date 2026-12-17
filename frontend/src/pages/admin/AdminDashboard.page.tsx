import { Error403Page } from "@/pages/ErrorStatus.page";

/**
 * The administration area has no index page of its own: its address answers
 * as forbidden, as the original does, and the tasks live under /admin/users,
 * /admin/renewals and /admin/pending-registrations.
 */
const AdminDashboardPage = () => <Error403Page />;

export default AdminDashboardPage;
