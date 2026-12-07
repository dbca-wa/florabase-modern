import { Link } from "react-router";
import { HelpLayout } from "@/features/help";

const HelpPrivacyPage = () => (
	<HelpLayout subtitle="Privacy Notice" active="privacy">
		<h2>About this Privacy Notice</h2>
		<p>
			This privacy notice explains how Florabase collects, uses, stores and
			discloses information provided through the Florabase website.
		</p>
		<p>
			Florabase is managed by the Western Australian Herbarium, Biodiversity and
			Conservation Science, Department of Biodiversity, Conservation and
			Attractions (DBCA). DBCA is committed to protecting the privacy of
			individuals and handling personal information in accordance with
			applicable Western Australian legislation and government policies. Further
			information about DBCA’s management of personal information is available
			in Corporate Policy Statement 29 – Privacy of Personal Information.
		</p>
		<h2>Information We Collect</h2>
		<h3>Personal Information</h3>
		<p>
			We may collect personal information that you voluntarily provide when you:
		</p>
		<ul className="list-disc pl-5">
			<li>register for a Florabase account</li>
			<li>sign in to Florabase</li>
			<li>request assistance or contact the Western Australian Herbarium</li>
			<li>submit feedback or other correspondence.</li>
		</ul>
		<p>The personal information collected may include:</p>
		<ul className="list-disc pl-5">
			<li>name</li>
			<li>email address</li>
			<li>username</li>
			<li>organisation (where provided)</li>
			<li>correspondence and support requests.</li>
		</ul>
		<p>
			This information is collected only where necessary to provide access to
			Florabase services, manage user accounts, and respond to enquiries.
		</p>
		<h3>Website Visit Information</h3>
		<p>
			When you visit Florabase, technical information may be automatically
			collected, including:
		</p>
		<ul className="list-disc pl-5">
			<li>IP address or server address</li>
			<li>domain name</li>
			<li>date and time of access</li>
			<li>pages viewed</li>
			<li>search requests performed</li>
			<li>files downloaded</li>
			<li>referring website</li>
			<li>browser type and version</li>
			<li>operating system</li>
			<li>device information.</li>
		</ul>
		<p>
			Some of this information may constitute personal information under
			applicable privacy requirements.
		</p>
		<h3>Account and Authentication Information</h3>
		<p>
			When you sign in, Florabase may collect and store information relating to
			authentication and account activity, including:
		</p>
		<ul className="list-disc pl-5">
			<li>username and login identifier</li>
			<li>login dates and times</li>
			<li>failed and successful authentication events</li>
			<li>user preferences and account settings</li>
			<li>security and audit logs.</li>
		</ul>
		<p>
			This information is used to maintain system security, manage access
			permissions, investigate incidents, and support users.
		</p>
		<h2>How We Collect Information</h2>
		<h3>Information You Provide</h3>
		<p>Most personal information is collected directly from you when you:</p>
		<ul className="list-disc pl-5">
			<li>create or manage an account</li>
			<li>sign in to Florabase</li>
			<li>contact the Western Australian Herbarium</li>
			<li>request support or provide feedback.</li>
		</ul>
		<p>
			Providing personal information is voluntary; however, failure to provide
			requested information may prevent access to account-based features or
			limit our ability to provide assistance
		</p>
		<h3>Cookies and Website Analytics</h3>
		<p>Florabase uses cookies and similar technologies to:</p>
		<ul className="list-disc pl-5">
			<li>maintain authenticated sessions</li>
			<li>remember user preferences</li>
			<li>improve website performance and functionality</li>
			<li>support security and system administration.</li>
		</ul>
		<p>
			You may disable cookies through your browser settings; however, some
			features of Florabase may not function correctly if cookies are disabled.
		</p>
		<h3>Third-Party Analytics Services</h3>
		<p>
			We use Plausible Analytics to store and manage Florabase’s usage data.
			Plausible Analytics stores information about your use of Florabase
			according to its{" "}
			<a href="https://plausible.io/data-policy">data policy</a>. This data
			policy outlines the exact statistics being tracked, but please note that
			your personal data is not collected, and you cannot be tracked across the
			Internet through this service.
		</p>
		<p>
			This service help us understand visitor behaviour and improve the website.
		</p>
		<h2>Use of Information</h2>
		<p>Information collected through Florabase may be used to:</p>
		<ul className="list-disc pl-5">
			<li>provide and administer Florabase services</li>
			<li>authenticate and manage user access</li>
			<li>respond to enquiries and support requests</li>
			<li>improve website content, functionality and performance</li>
			<li>monitor website security and investigate incidents</li>
			<li>maintain system audit records</li>
			<li>
				support scientific, administrative and operational activities of the
				Western Australian Herbarium
			</li>
			<li>meet legal, regulatory, audit and reporting obligations.</li>
		</ul>
		<p>
			Information will generally only be used for the purpose for which it was
			collected or for a directly related purpose.
		</p>
		<h2>Disclosure of Information</h2>
		<p>Personal information may be disclosed:</p>
		<ul className="list-disc pl-5">
			<li>where required or authorised by law</li>
			<li>to authorised DBCA employees and contractors</li>
			<li>
				to service providers supporting the operation, hosting and maintenance
				of Florabase
			</li>
			<li>to government agencies where authorised or required</li>
			<li>where consent has been provided by the individual concerned.</li>
		</ul>
		<p>
			DBCA will take reasonable steps to ensure personal information is
			appropriately protected when disclosed to third parties.
		</p>
		<h2>Data Security</h2>
		<p>
			DBCA takes reasonable steps to protect information held through Florabase
			from unauthorised access, misuse, interference, loss, modification or
			disclosure.
		</p>
		<p>
			Access to account information and administrative functions is restricted
			to authorised personnel and protected through authentication and security
			controls. However, no internet transmission or electronic storage system
			can be guaranteed to be completely secure.
		</p>
		<h2>Access and Correction</h2>
		<p>
			You may request access to, or correction of, personal information held
			about you by DBCA. For privacy enquiries, please contact: Email:{" "}
			<a href="mailto:privacy@dbca.wa.gov.au">privacy@dbca.wa.gov.au</a>.
		</p>
		<p>
			For Florabase-related enquiries, please{" "}
			<Link to="/help/contact">contact the Western Australian Herbarium</Link>.
		</p>
		<p>
			This Privacy Statement was updated on <strong>10 July 2026</strong>.
		</p>
	</HelpLayout>
);

export default HelpPrivacyPage;
