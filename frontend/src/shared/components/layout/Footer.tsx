import { useUIStore } from "@/app/providers/store.provider";
import { cn } from "@/shared/utils";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router";
import { Button } from "../ui";

const Links = observer(() => {
	const isMobile = useUIStore().isMobile;
	const navigate = useNavigate();

	return (
		<ul className="flex flex-row gap-5 text-md">
			<li>
				<a
					onClick={() => navigate("/help")}
					className={"footer-link text-sm"}
				>
					About
				</a>
			</li>
			<li>
				<a
					onClick={() => navigate("/help/contact")}
					className={"footer-link text-sm"}
				>
					Contact
				</a>
			</li>
			<li>
				<a
					onClick={() => navigate("/help/copyright")}
					className={"footer-link text-sm"}
				>
					Copyright and Conditions of Access
				</a>
			</li>
			<li>
				<a
					onClick={() => navigate("/help/privacy")}
					className={"footer-link text-sm"}
				>
					Privacy
				</a>
			</li>
		</ul>
	);
});

const OtherInfo = () => {
	const navigate = useNavigate();

	return (
		<div className="mt-4">
			<p className="text-sm text-balance">
				FloraBase is produced by the staff of the{" "}
				<a
					className="footer-link"
					onClick={() =>
						window.open(
							"https://www.dbca.wa.gov.au/science/research-tools-and-repositories/western-australian-herbarium",
							"_blank",
						)
					}
				>
					Western Australian Herbarium
				</a>
				, Biodiversity and Conservation Science, Department of
				Biodiversity, Conservation and Attractions. Publication or other
				use of content on this site is unauthorised unless that use
				conforms with the{" "}
				<a
					className="footer-link"
					onClick={() => navigate("/help/copyright")}
				>
					copyright statement
				</a>
				.
			</p>
		</div>
	);
};

const Citing = observer(() => {
	const isMobile = useUIStore().isMobile;
	const navigate = useNavigate();
	return (
		<div className="w-full text-balance">
			<h5 className="text-sm font-bold mb-3 md:mt-0">Cite FloraBase</h5>
			<p className="text-sm">
				Western Australian Herbarium (1998–). FloraBase—the Western
				Australian Flora. Department of Biodiversity, Conservation and
				Attractions.{" "}
				<Button onClick={() => navigate("/")} variant={"footerButton"}>
					https://florabase.dbca.wa.gov.au/
				</Button>
				<br />
				(Accessed{" "}
				{new Date().toLocaleDateString("en-AU", {
					day: "numeric",
					month: "long",
					year: "numeric",
				})}
				).
			</p>
		</div>
	);
});

const Logos = observer(() => {
	const isMobile = useUIStore().isMobile;

	return (
		<div
			className={cn(
				"flex gap-4 mt-6 text-center w-full items-center",
				// "bg-orange-400"
			)}
		>
			<img
				src="/images/logo-dbca-white.png"
				className={cn(
					"max-h-30 w-fit",
					// "bg-red-500"
				)}
				title="FloraBase is a Department of Biodiversity, Conservation and Attractions site"
				alt="DBCA logo"
			/>
			<img
				src="/images/logo-bcs-white.png"
				className={cn(
					// "bg-red-500 ",
					isMobile ? "max-h-30 w-fit" : "max-h-30 w-fit",
				)}
				title="FloraBase is a Department of Biodiversity, Conservation and Attractions Biodiversity and Conservation Science site"
				alt="DBCA Biodiversity and Conservation Science logo"
			/>
		</div>
	);
});

const Footer = observer(() => {
	const isMobile = useUIStore().isMobile;
	const navigate = useNavigate();

	return (
		<footer
			className={cn(
				"text-white py-6 fb-brand",
				"mobile-padding md:tablet-padding lg:desktop-padding",
			)}
			style={{
				borderTop:
					"2px solid color-mix(in srgb, var(--fb-brand) 85%, black)",
			}}
		>
			<div className="mx-auto px-4">
				<div className="flex gap-6">
					<div className="w-full">
						<Links />
						<OtherInfo />
					</div>
					<div className="w-full">
						<Citing />
					</div>
				</div>
				<Logos />
			</div>
		</footer>
	);
});

export default Footer;
