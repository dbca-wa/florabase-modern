import { useSearchParams } from "react-router";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

/** The page shown after a name correction is sent, or when sending it failed. */
const HelpFixNameCompletePage = () => {
	const [params] = useSearchParams();
	const sent = params.get("success") !== "no";
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>
						{sent ? "Thanks for your input" : "Correction Form failure"}
					</PageTitle>
				</Preamble>
			}
		>
			{sent ? (
				<p>
					Your name correction form has been sent. We appreciate the time you
					have taken to inform us of a problem with Florabase.
				</p>
			) : (
				<>
					<h2>Unfortunately, we’re having trouble sending email right now.</h2>
					<p>
						We were unable to send the correction form as an email for an
						unknown reason. We will attend to this fault as soon as we can.
					</p>
				</>
			)}
			<p>
				Thank You,
				<br /> Western Australian Herbarium,
				<br /> Department of Biodiversity, Conservation and Attractions.
			</p>
		</PageLayout>
	);
};

export default HelpFixNameCompletePage;
