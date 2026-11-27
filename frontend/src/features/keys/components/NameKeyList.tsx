import { Link } from "react-router";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { NameKeys } from "@/shared/types";
import { profileKeyUrl } from "../utils/key-links";
import { Card, CardBody, CardFooter } from "./KeyCard";

/** The keys available for one name, each with a button that starts it. */
export const NameKeyList = ({ data }: { data: NameKeys }) => (
	<>
		<div className="mb-12">
			{data.keys.map((key) => (
				<Card key={key.id} className="mb-4">
					<CardBody>
						<h2 className="mt-0 mb-2 font-heading text-[calc(1.2583rem+0.1vw)] leading-[1.2] font-medium text-fb-body xl:text-[1.3333rem]">
							{key.title}
						</h2>
						{key.compiler && <p>{key.compiler}</p>}
					</CardBody>
					<CardFooter>
						<a
							href={profileKeyUrl(key)}
							className={fbButton("primary")}
							target="_blank"
							rel="noreferrer"
						>
							Run
						</a>
					</CardFooter>
				</Card>
			))}
		</div>
		<WarningAlert variant="info" title="How to Get Started" titleAs="h2">
			<p>
				<strong>
					<Link to="/help/keys">Check the system requirements and install</Link>
				</strong>{" "}
				the required software.
			</p>
		</WarningAlert>
	</>
);
