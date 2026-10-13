import { Link } from "react-router";
import { LatestPosts } from "@/features/flora";
import { PageLayout } from "@/shared/components/layout/ContentContainer";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { HERBARIUM_URL } from "@/shared/constants";

const HOME_LINKS = [
	{ label: "Search", to: "/search/advanced" },
	{ label: "Browse", to: "/browse/family" },
	{ label: "Keys", to: "/keys" },
];

const Introduction = () => (
	<>
		<div className="container-fb mt-12">
			<p className="lead">
				Florabase is a dynamic and interactive resource brought to you by the{" "}
				<a
					href={HERBARIUM_URL}
					className="text-fb-dark no-underline hover:text-fb-dark hover:underline"
				>
					Western Australian Herbarium
				</a>{" "}
				that provides information about our State’s extraordinary botanical
				diversity.
			</p>
			<p>
				The Western Australian Herbarium acknowledges the Traditional Owners of
				the land and waters from where our collections have come, and pays
				respect to their Elders past, present and emerging.
			</p>
			<div className="-mx-3 flex flex-wrap">
				{HOME_LINKS.map((link, index) => (
					<div key={link.to} className="w-full px-3 md:w-1/3">
						<Link
							to={link.to}
							className={fbButton(
								"primary",
								"lg",
								index === HOME_LINKS.length - 1
									? "mt-2 block w-full"
									: "mt-2 mb-1 block w-full"
							)}
						>
							{link.label}
						</Link>
					</div>
				))}
			</div>
		</div>
		<hr className="my-12" />
	</>
);

/** The home page: introduction, quick links and the latest In Focus posts. */
export const DashboardPage = () => (
	<PageLayout preamble={<Introduction />}>
		<LatestPosts />
	</PageLayout>
);

export default DashboardPage;
