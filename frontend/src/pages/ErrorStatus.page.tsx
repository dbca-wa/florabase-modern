import { Link } from "react-router";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

const APPLICATION_NAME = "FloraBase";

/** Bad request (400): the request could not be understood. */
export const Error400Page = () => (
	<PageLayout
		preamble={
			<Preamble>
				<PageTitle>Bad Request</PageTitle>
			</Preamble>
		}
	>
		<p className="mb-4 text-xl font-light">
			Please check your inputs before trying again.
		</p>
		<p className="mb-4">
			{APPLICATION_NAME} must be used in accordance with the copyright and
			conditions of use.
		</p>
	</PageLayout>
);

/** Unauthorised (401): the section needs an account the visitor lacks. */
export const Error401Page = () => (
	<PageLayout
		preamble={
			<Preamble>
				<PageTitle>Unauthorised</PageTitle>
			</Preamble>
		}
	>
		<p className="mb-4 text-xl font-light">
			Most sections of {APPLICATION_NAME} are freely available, however this
			section is not.
		</p>
		<p className="mb-4">
			If you know you have access to this section, please note that your
			username and your password are case-sensitive. They must be typed exactly
			as they appear in the email you were sent when you signed up for an
			account. Please go back and try again.
		</p>
		<p className="mb-4">
			Otherwise, please enjoy those sections of the site which are freely
			available. Thank you for using {APPLICATION_NAME}!
		</p>
		<p className="mb-4">
			If you are sure this is an error, please{" "}
			<Link to="/help/contact">let us know</Link> and we will correct the
			problem as soon as possible.
		</p>
	</PageLayout>
);

/** Server error (500): the request failed on the server. */
export const Error500Page = () => (
	<PageLayout
		preamble={
			<Preamble>
				<PageTitle>Server Error</PageTitle>
			</Preamble>
		}
	>
		<p className="mb-4 text-xl font-light">
			We are unable to complete this request due to an error.
		</p>
		<p className="mb-4">
			The error has been logged, so there’s nothing more you need to do.
		</p>
	</PageLayout>
);
