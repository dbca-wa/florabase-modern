import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router";
import { useConfirmSignUp } from "@/features/auth";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

const TERM = "mb-0 font-bold";
const DEFINITION = "mb-2 ml-0";

/** Confirms the email address of a new account using the code from the email. */
const SignUpConfirmPage = () => {
	const [params] = useSearchParams();
	const code = params.get("c");
	const confirm = useConfirmSignUp();
	const { mutate } = confirm;
	const requested = useRef(false);

	useEffect(() => {
		if (code && !requested.current) {
			requested.current = true;
			mutate(code);
		}
	}, [code, mutate]);

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Sign Up Confirmation</PageTitle>
				</Preamble>
			}
		>
			{!code && (
				<WarningAlert
					variant="danger"
					title="Account Confirmation Error"
					titleAs="h2"
				>
					<p>
						It looks like your request was missing some important information
						that we use to complete the email confirmation process.
					</p>
					<dl>
						<dt className={TERM}>
							Is the link we sent you by email causing trouble?
						</dt>
						<dd className={DEFINITION}>
							Copy and paste the link we sent to you by email into your
							browser’s address bar, as gremlins between us may simply have
							messed up the link.
						</dd>
						<dt className={TERM}>Something else?</dt>
						<dd className={DEFINITION}>
							<Link to="/help/mail?id=feedback">Contact us for help</Link>.
						</dd>
					</dl>
				</WarningAlert>
			)}
			{confirm.isSuccess && (
				<>
					<p>
						Your email address has now been confirmed!{" "}
						<Link to="/auth/login">Sign in</Link> to get started with your
						account.
					</p>
					{confirm.data.wants_specimen_access && (
						<>
							<h3>Specimen Access</h3>
							<p>
								As you requested Specimen access, we will process your request
								and reply in the next few working days.
							</p>
						</>
					)}
				</>
			)}
			{confirm.isError && (
				<WarningAlert
					variant="danger"
					title="Account Confirmation Error"
					titleAs="h2"
				>
					<p>
						We were unable to confirm your account due to an unexpected problem.
					</p>
					<dl>
						<dt className={TERM}>Have you confirmed your account already?</dt>
						<dd className={DEFINITION}>
							<Link to="/auth/login">Sign in to get started</Link>.
						</dd>
						<dt className={TERM}>If you signed up more than 48 hours ago</dt>
						<dd className={DEFINITION}>
							Your request has been timed out for security reasons. If this is
							the case for you, please <Link to="/auth/sign-up">Sign Up</Link>{" "}
							again and confirm your account registration promptly thereafter.
						</dd>
					</dl>
				</WarningAlert>
			)}
		</PageLayout>
	);
};

export default SignUpConfirmPage;
