import { FbCard, FbCardBody } from "@/shared/components/layout/FbCard";

/** The privacy notice shown above the sign up button. */
export const SignUpNotice = () => (
	<FbCard className="mb-4 bg-fb-light">
		<FbCardBody>
			<h2 className="mt-0 mb-4 text-[calc(1.25833rem+0.09996vw)] text-inherit xl:text-[1.3333rem]">
				Collection Notice
			</h2>
			<p>
				The Department of Biodiversity, Conservation and Attractions (DBCA)
				collects personal information through Florabase for the purposes of:
			</p>
			<ul>
				<li>authenticating and managing user access to Florabase</li>
				<li>maintaining the security and integrity of the system</li>
				<li>providing user support and administering user accounts</li>
				<li>monitoring and auditing system usage</li>
				<li>
					meeting legal, regulatory and government record-keeping requirements.
				</li>
			</ul>
			<p>
				The personal information collected may include your name, email address,
				username and information relating to your use of the system. If you
				choose not to provide the requested personal information, you may be
				unable to access certain Florabase functionality, create an account, or
				receive support services.
			</p>
			<p>
				For further information about how DBCA manages personal information,
				please refer to DBCA’s Privacy Policy.
			</p>
			<p className="mb-0">
				If you have any questions about how your personal information will be
				handled, would like to access or correct your personal information, or
				wish to make a privacy enquiry, please contact{" "}
				<a href="mailto:privacy@dbca.wa.gov.au">privacy@dbca.wa.gov.au</a>.
			</p>
		</FbCardBody>
	</FbCard>
);
