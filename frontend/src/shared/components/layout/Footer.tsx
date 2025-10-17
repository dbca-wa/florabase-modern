import { useUIStore } from "@/app/providers/store.provider";
import { cn } from "@/shared/utils";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui";

const Links = observer(() => {
	const isMobile = useUIStore().isMobile;
	const navigate = useNavigate();

	return (
		<ul className="flex flex-col gap-1 mt-3 text-md justify-center text-center">
			<li>
				<Button
					onClick={() => navigate("/help")}
					variant={"footerButton"}
				>
					About
				</Button>
			</li>
			<li>
				<Button
					onClick={() => navigate("/help/contact")}
					variant={"footerButton"}
				>
					Contact
				</Button>
			</li>
			<li>
				<Button
					onClick={() => navigate("/help/copyright")}
					variant={"footerButton"}
				>
					Copyright and Conditions of Access
				</Button>
			</li>
		</ul>
	);
});

const OtherInfo = () => {
	const navigate = useNavigate();

	return (
		<div className="mt-4">
			<p className="text-sm text-center text-balance">
				FloraBase is produced by the staff of the{" "}
				<Button
					onClick={() =>
						window.open(
							"https://www.dbca.wa.gov.au/science/research-tools-and-repositories/western-australian-herbarium",
							"_blank"
						)
					}
					variant={"footerButton"}
				>
					Western Australian Herbarium
				</Button>
				, Biodiversity and Conservation Science, Department of
				Biodiversity, Conservation and Attractions. Publication or other
				use of content on this site is unauthorised unless that use
				conforms with the{" "}
				<Button
					onClick={() => navigate("/help/copyright")}
					variant={"footerButton"}
				>
					copyright statement
				</Button>
				.
			</p>
		</div>
	);
};

const Citing = observer(() => {
	const isMobile = useUIStore().isMobile;
	const navigate = useNavigate();
	return (
		<div className="text-center text-balance">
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
				"flex flex-col gap-4 mt-6 justify-center text-center w-full items-center"
				// "bg-orange-400"
			)}
		>
			<img
				src="/images/logo-bcs-white.png"
				className={cn(
					// "bg-red-500 ",
					isMobile ? "max-h-30 w-fit" : "max-h-30 w-fit"
				)}
				title="FloraBase is a Department of Biodiversity, Conservation and Attractions Biodiversity and Conservation Science site"
				alt="DBCA Biodiversity and Conservation Science logo"
			/>
			<img
				src="/images/logo-dbca-white.png"
				className={cn(
					"max-h-30 w-fit"
					// "bg-red-500"
				)}
				title="FloraBase is a Department of Biodiversity, Conservation and Attractions site"
				alt="DBCA logo"
			/>
		</div>
	);
});

const Footer = observer(() => {
	const isMobile = useUIStore().isMobile;
	const navigate = useNavigate();

	return (
		<footer
			className="text-white px-3 py-6 fb-brand"
			style={{
				borderTop:
					"2px solid color-mix(in srgb, var(--fb-brand) 85%, black)",
			}}
		>
			<div className="mx-auto px-4">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
					<div className="lg:col-span-7">
						<Links />
						<OtherInfo />
					</div>
					<Citing />
				</div>
				<Logos />
			</div>
		</footer>
	);
});

export default Footer;
