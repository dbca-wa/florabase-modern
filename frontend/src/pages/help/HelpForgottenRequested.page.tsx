import { Navigate, useLocation } from "react-router";
import type { ForgottenResponse } from "@/features/help";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { formatDateTimeWithZone } from "@/shared/utils/date-format.utils";

/** Step two of a forgotten password: the reset email is on its way. */
const HelpForgottenRequestedPage = () => {
	const state = useLocation().state as ForgottenResponse | null;
	if (!state?.expires_at) return <Navigate to="/help/forgotten" replace />;
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Forgotten your Password?</PageTitle>
				</Preamble>
			}
		>
			<p className="lead">
				We have registered your forgotten password request. It will expire in{" "}
				{state.timeout_minutes} minutes at{" "}
				{formatDateTimeWithZone(state.expires_at)}.
			</p>
			<p>
				An <strong>email</strong> is now making its way to your inbox that
				contains <strong>instructions on how to get a new password</strong>.
				Please follow the instructions found in that message before it expires
				(above) to ensure you can complete this request.
			</p>
		</PageLayout>
	);
};

export default HelpForgottenRequestedPage;
