import { Link } from "react-router";
import { HERBARIUM_URL } from "@/shared/constants";
import { formatLongDate } from "@/shared/utils/date-format.utils";

const FOOTER_LINKS = [
	{ label: "About", to: "/help" },
	{ label: "Contact", to: "/help/contact" },
	{ label: "Copyright and Conditions of Access", to: "/help/copyright" },
	{ label: "Privacy", to: "/help/privacy" },
];

const LINK_CLASS = "font-black text-fb-light underline hover:text-fb-light";

/** Site footer: policy links, the citation for the site, and the department logos. */
const Footer = () => {
	const siteUrl = `${window.location.origin}/`;

	return (
		<footer className="mt-12 border-t-2 border-fb-brand-dark bg-fb-brand p-6 text-sm leading-[21px] text-fb-light print:mt-4 print:border-0 print:bg-transparent print:p-0 print:text-black">
			<div className="container-fb">
				<div className="-mx-3 flex flex-wrap">
					<div className="w-full px-3 lg:w-7/12">
						<ul className="mt-4 mb-4 list-none pl-0 md:mt-0 print:hidden">
							{FOOTER_LINKS.map((link) => (
								<li key={link.to} className="mr-2 inline-block pb-1 last:mr-0">
									<Link to={link.to} className={LINK_CLASS}>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
						<p>
							Florabase is produced by the staff of the{" "}
							<a href={HERBARIUM_URL} className={LINK_CLASS}>
								Western Australian Herbarium
							</a>
							, Biodiversity and Conservation Science, Department of
							Biodiversity, Conservation and Attractions. Publication or other
							use of content on this site is unauthorised unless that use
							conforms with the{" "}
							<Link to="/help/copyright" className={LINK_CLASS}>
								copyright statement
							</Link>
							.
						</p>
					</div>
					<div className="w-full px-3 lg:w-5/12">
						<h5 className="mt-4 mb-4 font-sans text-sm leading-[1.2] md:mt-0 print:hidden">
							Cite Florabase
						</h5>
						<p>
							Western Australian Herbarium (1998–). Florabase—the Western
							Australian flora. Department of Biodiversity, Conservation and
							Attractions.{" "}
							<a href={siteUrl} className={`${LINK_CLASS} whitespace-nowrap`}>
								{siteUrl}
							</a>
							<br />
							(Accessed {formatLongDate(new Date())}).
						</p>
					</div>
				</div>
				<div className="-mx-3 flex flex-wrap print:hidden">
					<div className="w-full px-3">
						<img
							src="/images/logo-dbca-white.png"
							className="mb-0 block h-auto max-w-full md:me-4 md:inline-block sm:max-w-[450px]"
							title="Florabase is a Department of Biodiversity, Conservation and Attractions site"
							alt="DBCA logo"
						/>{" "}
						<img
							src="/images/logo-bcs-white.png"
							className="mb-4 block h-auto max-w-[200px] md:inline-block sm:max-w-[300px]"
							title="Florabase is a Department of Biodiversity, Conservation and Attractions Biodiversity and Conservation Science site"
							alt="DBCA Biodiversity and Conservation Science logo"
						/>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
