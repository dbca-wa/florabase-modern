import { Link } from "react-router";
import { FaCheck } from "react-icons/fa6";
import { SafeHtml } from "@/shared/components/SafeHtml";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { cn } from "@/shared/utils";
import type { CuratedKey, CuratedKeyList } from "@/shared/types";
import {
	keyFileUrl,
	staffProfileUrl,
	wageneraFamilyUrl,
} from "../utils/key-links";
import { Card, CardBody, CardFooter, CardHeader, CardList } from "./KeyCard";

const SOFTWARE = {
	lucid: "Software: Lucid 3 / 4 (Javascript)",
	delta: "Software: Open DELTA / CSIRO DELTA",
};

const KeyEntry = ({ entry }: { entry: CuratedKey }) => (
	<div
		className={cn(
			"mt-6 w-full shrink-0 px-3",
			entry.wide ? "md:w-full" : "md:w-1/2 lg:w-1/3"
		)}
	>
		<Card>
			<CardHeader>
				<SafeHtml html={entry.title} inline />
			</CardHeader>
			<CardBody>
				{entry.abstract.map((paragraph, index) => (
					<SafeHtml key={index} as="p" html={paragraph} inline />
				))}
				{entry.authors && (
					<p>
						<strong>Authors</strong>: <SafeHtml html={entry.authors} inline />
					</p>
				)}
			</CardBody>
			{entry.type && <CardList items={[SOFTWARE[entry.type]]} />}
			<CardFooter>
				{entry.start_links.map((link) => (
					<a
						key={link.url}
						href={keyFileUrl(link.url)}
						className={fbButton("primary")}
						target="_blank"
						rel="noreferrer"
					>
						{link.text}
					</a>
				))}
			</CardFooter>
		</Card>
	</div>
);

const chunk = <T,>(items: T[], size: number): T[][] =>
	Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
		items.slice(i * size, i * size + size)
	);

const WageneraEntry = ({
	families,
}: {
	families: CuratedKeyList["wagenera_families"];
}) => (
	<div className="mt-6 w-full shrink-0 px-3">
		<a id="wagenera" />
		<Card>
			<CardHeader>WAGenera</CardHeader>
			<CardBody>
				<p>
					A key to Western Australian families and genera of flowering plants by{" "}
					<a href={staffProfileUrl(860)}>T.D. Macfarlane</a>, L. Watson and N.G.
					Marchant.
				</p>
			</CardBody>
			<CardList
				items={[
					<Link to="/keys/wagenera">Project Details</Link>,
					<a href={keyFileUrl("/help/keys/intkey_tutorial.pdf")}>
						DELTA Intkey Tutorial
					</a>,
					<a href={keyFileUrl("/help/keys/wagenera_guide.pdf")}>User Guide</a>,
					SOFTWARE.delta,
				]}
			/>
			<CardBody className="[&>h3]:mt-8 [&>h3]:mb-4">
				<p>
					<a
						href={keyFileUrl("/science/key/wagenera/normal.ink")}
						className={fbButton("primary")}
					>
						Open the Key to Genera
					</a>
				</p>
				<p>
					Perform an identification to genus level directly, without reference
					to any family.
				</p>
				<p>
					<a
						href={keyFileUrl("/science/key/wagenera/families.ink")}
						className={fbButton("primary")}
					>
						Open the Key to Families
					</a>
				</p>
				<p>
					Perform an identification to family level. Useful when only
					family-level information is required.
				</p>
				<h3 className="font-heading text-[calc(1.275rem+0.3vw)] leading-[1.2] font-medium text-fb-muted xl:text-2xl">
					Key to Genera Within Families
				</h3>
				<p>
					Perform an identification to genus level within a particular family of
					vascular plant. <strong>{families.length} keys</strong> are currently
					available, below.
				</p>
			</CardBody>
			<div className="overflow-x-auto">
				<table className="mb-0 w-full border-collapse align-top text-black">
					<tbody>
						{chunk(families, 3).map((row) => (
							<tr key={row[0].id}>
								{row.map((family) => (
									<td
										key={family.id}
										className="border-b border-fb-border bg-white p-2"
									>
										<a
											className={fbButton("primary")}
											href={wageneraFamilyUrl(family.id)}
										>
											{family.name}{" "}
										</a>
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</Card>
	</div>
);

const GetStarted = () => (
	<div className="-mx-3 flex flex-wrap">
		<div className="w-full shrink-0 px-3">
			<Card className="mt-4 border-fb-brand">
				<CardHeader
					as="h3"
					id="get-started"
					className="mb-0 bg-fb-brand text-[calc(1.2583rem+0.1vw)] text-white xl:text-[1.3333rem]"
				>
					How to get started
				</CardHeader>
				<CardBody>
					<p className="lead">
						<strong>
							<Link to="/help/keys">
								Check the system requirements and install
							</Link>{" "}
							the required software.
						</strong>
					</p>
					<p>
						Interactive keys are computer-aided identification tools that assist
						with finding the correct name for an unidentified specimen. These
						keys provide numerous benefits over the traditional printed
						dichotomous key, including:
					</p>
					<ul className="mb-4 ml-6 list-none pl-0">
						{[
							<>
								Ordering the characters to start with the one that{" "}
								<strong>best separates</strong> the remaining taxa
							</>,
							<>
								Characters can be <strong>scored in any order</strong>,
								depending on the material you have available
							</>,
							<>
								Contain <strong>illustrations and text</strong> explaining the
								terminology used for many of the plant parts
							</>,
						].map((item, index) => (
							<li key={index} className="relative">
								<span className="absolute top-0 -left-8 w-8 text-center text-[#ced4da]">
									<FaCheck
										className="inline-block h-[1em] w-[1.25em] align-[-0.125em]"
										aria-hidden
									/>
								</span>
								{item}
							</li>
						))}
					</ul>
					<p>
						Authors, please see our{" "}
						<Link to="/help/docs">Publication Guidelines and Tutorials</Link>.
					</p>
				</CardBody>
			</Card>
		</div>
	</div>
);

/** The curated list of interactive keys, the WAGenera key and how to start. */
export const CuratedKeys = ({ data }: { data: CuratedKeyList | undefined }) => (
	<>
		<p className="lead mb-4">
			Our curated list of interactive plant identification keys.
		</p>
		<p className="mb-4">
			Our <a href="#get-started">getting started guide</a> will help you get
			your device prepared to use some of these keys.
		</p>
		<div className="-mx-3 mt-6 flex flex-wrap">
			{[...(data?.keys ?? [])]
				.sort((a, b) =>
					a.title
						.replace(/<[^>]+>/g, "")
						.localeCompare(b.title.replace(/<[^>]+>/g, ""), "en", {
							numeric: true,
							sensitivity: "base",
						})
				)
				.map((entry) => (
					<KeyEntry key={entry.id} entry={entry} />
				))}
			{data && <WageneraEntry families={data.wagenera_families} />}
		</div>
		<GetStarted />
	</>
);
