import { Link, useSearchParams } from "react-router";
import { Preamble } from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** The end of a sign up: the confirmation email is on its way, or could not be sent. */
const SignUpCompletePage = () => {
	const [params] = useSearchParams();
	const success = params.get("success") === "yes";
	return (
		<>
			<Preamble>
				<PageTitle>
					{success ? "Thanks for signing up" : "Sign Up failed"}
				</PageTitle>
			</Preamble>
			{/* Unlike other pages, this one has no end marker under its content. */}
			<div id="main-container" className="container-fb">
				<main id="main-content" className="-mx-3 flow-root px-3">
					{success ? (
						<p className="mb-4 text-xl font-light">
							A confirmation email is now making its way to your inbox so that
							we can confirm your email address. Please follow the instructions
							found in that message to ensure you can access your new account.
						</p>
					) : (
						<>
							<h2>
								Unfortunately, we’re having trouble sending email right now.
							</h2>
							<p>
								Ordinarily we’d ask you to confirm your account using the
								instructions in the message, but we’re not currently able to
								send email. We will attend to this fault as soon as we can.
							</p>
							<p>
								<strong>
									If you do not receive an email from us on this matter in the
									next few days
								</strong>{" "}
								please contact us directly through our{" "}
								<Link to="/help/mail?id=feedback">Feedback form</Link>.
							</p>
						</>
					)}
				</main>
			</div>
		</>
	);
};

export default SignUpCompletePage;
