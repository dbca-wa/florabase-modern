import { Link } from "react-router";
import { HelpLayout } from "@/features/help";

const HelpContactPage = () => (
	<HelpLayout subtitle="Contact Us" active="contact-us">
		<p>
			If you have a comment to make on any part of Florabase, or a question to
			ask, please{" "}
			<strong>
				<Link to="/help/mail?id=feedback">email your comments</Link>
			</strong>{" "}
			to us.
		</p>
		<p>
			If you have specific notes to make regarding corrections or additions to
			names, locations or specimen data you can notify us about problems with
			this data using the <Link to="/help/searchicons">corrections button</Link>{" "}
			when you see it on a search result page.
		</p>
		<p>
			Note that we cannot respond to all email. Florabase has been designed to
			enable you to answer an enormous number of questions yourself, and we hope
			that it fulfils this purpose.
		</p>
	</HelpLayout>
);

export default HelpContactPage;
