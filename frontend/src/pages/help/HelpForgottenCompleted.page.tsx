import { useLocation } from "react-router";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** The end of a forgotten password: the new password is set. */
const HelpForgottenCompletedPage = () => {
	const state = useLocation().state as { message?: string } | null;
	return (
		<>
			<Preamble>
				<PageTitle subtitle="Complete">Forgotten your Password?</PageTitle>
			</Preamble>
			{state?.message && (
				<PageLayout>
					<WarningAlert variant="info">
						<p>{state.message}</p>
					</WarningAlert>
				</PageLayout>
			)}
		</>
	);
};

export default HelpForgottenCompletedPage;
