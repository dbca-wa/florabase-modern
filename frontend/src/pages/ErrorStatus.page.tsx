import type { ReactNode } from "react";
import { Link } from "react-router";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

const APPLICATION_NAME = "Florabase";
/** Where visitors report a problem with the site. */
export const ERROR_REPORTING_URL = "/help/mail?id=error";

const LEAD = "mb-4 text-xl font-light";

/** An error page: the status as the title, then the explanation. */
export const ErrorLayout = ({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) => (
	<PageLayout
		preamble={
			<Preamble>
				<PageTitle>{title}</PageTitle>
			</Preamble>
		}
	>
		{children}
	</PageLayout>
);

/** The link to the error report form. */
const LetUsKnow = () => (
	<p>
		If you are sure this is an error, please{" "}
		<Link to={ERROR_REPORTING_URL}>let us know</Link> and we will correct the
		problem as soon as possible.
	</p>
);

/** Bad request (400): the request could not be understood. */
export const Error400Page = () => (
	<ErrorLayout title="400 Bad Request">
		<p className={LEAD}>Please check your inputs before trying again.</p>
		<p>
			{APPLICATION_NAME} must be used in accordance with the copyright and
			conditions of use.
		</p>
	</ErrorLayout>
);

/** Unauthorised (401): the section needs an account the visitor lacks. */
export const Error401Page = () => (
	<ErrorLayout title="401 Unauthorized">
		<p className={LEAD}>
			Most sections of {APPLICATION_NAME} are freely available, however this
			section is not.
		</p>
		<p>
			If you know you have access to this section, please note that your
			username and your password are case-sensitive. They must be typed exactly
			as they appear in the email you were sent when you signed up for an
			account. Please go back and try again.
		</p>
		<p>
			Otherwise, please enjoy those sections of the site which are freely
			available. Thank you for using {APPLICATION_NAME}!
		</p>
		<LetUsKnow />
	</ErrorLayout>
);

/** Forbidden (403): the signed-in account may not use this page. */
export const Error403Page = () => (
	<ErrorLayout title="403 Forbidden">
		<p className={LEAD}>Oops! There is nothing available to you at this URL.</p>
		<p>
			There are many pages available from our menu, above, please try one of
			those.
		</p>
		<LetUsKnow />
	</ErrorLayout>
);

/** Not found (404): no page at this address. */
export const Error404Page = () => (
	<ErrorLayout title="Page Not Found">
		<p className={LEAD}>
			You have followed an outdated or incorrect link. The menu above should
			provide you with the pages available in {APPLICATION_NAME}.
		</p>
		<h2 className="mt-0 text-[calc(1.25833rem+0.09996vw)] xl:text-[1.3333rem]">
			You followed a link on another website to {APPLICATION_NAME}
		</h2>
		<p>
			The other website has a link that is wrong, please let that site know they
			need to fix their link to {APPLICATION_NAME}.
		</p>
		<h2 className="mt-0 text-[calc(1.25833rem+0.09996vw)] xl:text-[1.3333rem]">
			You followed a link in {APPLICATION_NAME}
		</h2>
		<p>
			Please <Link to={ERROR_REPORTING_URL}>let us know</Link> and we will
			correct the problem as soon as possible.
		</p>
	</ErrorLayout>
);

/** Server error (500): the request failed on the server. */
export const Error500Page = () => (
	<ErrorLayout title="500 Internal Server Error">
		<p className={LEAD}>
			We are unable to complete this request due to an error.
		</p>
		<p>The error has been logged, so there’s nothing more you need to do.</p>
	</ErrorLayout>
);
