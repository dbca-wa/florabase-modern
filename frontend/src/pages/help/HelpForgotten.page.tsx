import { ForgottenRequestForm } from "@/features/help";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** Step one of a forgotten password: identify the account. */
const HelpForgottenPage = () => (
	<PageLayout
		preamble={
			<Preamble>
				<PageTitle>Forgotten your Password?</PageTitle>
			</Preamble>
		}
	>
		<ForgottenRequestForm />
	</PageLayout>
);

export default HelpForgottenPage;
