import { useSearchParams } from "react-router";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** The page shown after a feedback message is sent, or when sending it failed. */
const HelpMailCompletePage = () => {
	const [params] = useSearchParams();
	const sent = params.get("success") !== "no";
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>
						{sent ? "Thanks for your input" : "Message send failure"}
					</PageTitle>
				</Preamble>
			}
		>
			{sent ? (
				<p className="lead">
					Your message has been sent. We appreciate that you have taken the time
					to contribute to Florabase.
				</p>
			) : (
				<>
					<h2>Unfortunately, we’re having trouble sending email right now.</h2>
					<p>
						We were unable to send the message as an email for an unknown
						reason. We will attend to this fault as soon as we can.
					</p>
				</>
			)}
			<p>Thank You!</p>
			<address className="mb-4">
				<strong>Western Australian Herbarium</strong>,
				<br /> Department of Biodiversity, Conservation and Attractions
			</address>
		</PageLayout>
	);
};

export default HelpMailCompletePage;
