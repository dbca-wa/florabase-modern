import LatestPosts from "@/features/blog/components/LatestPosts";
import { Button } from "@/shared/components/ui";
import { useNavigate } from "react-router-dom";

const Preamble = () => {
	return (
		<div
			className=""
			style={{
				color: "rgb(0,5,1)",
			}}
		>
			<p className="text-balance text-xl font-light">
				Florabase is a dynamic and interactive resource brought to you
				by the{" "}
				<Button
					onClick={() =>
						window.open(
							"https://www.dbca.wa.gov.au/science/research-tools-and-repositories/western-australian-herbarium",
							"_blank"
						)
					}
					variant={"inTextLink"}
					className="text-xl font-light"
				>
					Western Australian Herbarium
				</Button>{" "}
				that provides information about our State's extraordinary
				botanical diversity.
			</p>
			<p className="mt-4 text-[16px] font-normal">
				The Western Australian Herbarium acknowledges the Traditional
				Owners of the land and waters from where our collections have
				come, and pays respect to their Elders past, present and
				emerging.
			</p>
		</div>
	);
};

const DashButtons = () => {
	const navigate = useNavigate();
	return (
		<div className="flex flex-col gap-3 w-full">
			<Button
				onClick={() => navigate("/search/advanced")}
				variant={"dashButton"}
			>
				Search
			</Button>
			<Button
				onClick={() => navigate("/browse/family")}
				variant={"dashButton"}
			>
				Browse
			</Button>
			<Button onClick={() => navigate("/keys")} variant={"dashButton"}>
				Keys
			</Button>
		</div>
	);
};

export const DashboardPage = () => {
	return (
		<div className="flex flex-col gap-4 mb-12">
			<Preamble />
			<DashButtons />
			<LatestPosts />
		</div>
	);
};

export default DashboardPage;
