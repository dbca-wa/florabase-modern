import { Fragment, type ReactNode } from "react";
import { Link } from "react-router";
import { FaStar, FaStarHalfStroke } from "react-icons/fa6";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import { SafeHtml } from "@/shared/components/SafeHtml";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { cn } from "@/shared/utils";
import { formatLongDate } from "@/shared/utils/date-format.utils";
import type { AreaLayer, TaxonProfile } from "@/shared/types";
import {
	briefDescription,
	conservationCodeLabel,
	distributionText,
	hasBrief,
	hasConservationCode,
	profileBreadcrumb,
} from "../utils/profile.utils";
import { CensusName } from "./CensusName";
import { DistributionMap } from "./DistributionMap";
import { PhotoFigures } from "./PhotoFigures";

/** The breadcrumb from kingdom to the profiled name, above the title. */
export const ProfileBreadcrumb = ({ profile }: { profile: TaxonProfile }) => (
	<nav aria-label="Breadcrumb">
		<ol className="mb-8 flex list-none flex-wrap bg-fb-breadcrumb p-4">
			{profileBreadcrumb(profile.name, profile.breadcrumbs).map(
				(crumb, index) => {
					const content = crumb.name ? (
						<CensusName name={crumb.name} />
					) : (
						crumb.text
					);
					return (
						<li
							key={crumb.key}
							className={cn(
								"pb-0",
								index > 0 &&
									"pl-2 before:float-left before:pr-2 before:text-fb-muted before:content-['→']",
								crumb.active && "text-fb-muted"
							)}
							aria-current={crumb.active ? "page" : undefined}
						>
							{crumb.link ? (
								<Link to={crumb.link}>{content}</Link>
							) : (
								<span>{content}</span>
							)}
						</li>
					);
				}
			)}
		</ol>
	</nav>
);

/** The profile title: the formatted name, greyed when not current. */
export const ProfileTitle = ({ profile }: { profile: TaxonProfile }) =>
	profile.name.is_current ? (
		<CensusName name={profile.name} />
	) : (
		<span className="text-fb-secondary">
			<CensusName name={profile.name} />
		</span>
	);

interface FactProps {
	term: string;
	brief: boolean;
	children: ReactNode;
}

const Fact = ({ term, brief, children }: FactProps) => (
	<>
		<dt
			className={cn(
				"w-full px-3",
				brief ? "sm:w-6/12 xl:w-5/12" : "sm:w-4/12 lg:w-3/12 2xl:w-2/12"
			)}
		>
			{term}
		</dt>
		<dd
			className={cn(
				"mb-1 w-full px-3",
				brief ? "sm:w-6/12 xl:w-7/12" : "sm:w-8/12 lg:w-9/12 2xl:w-10/12"
			)}
		>
			{children}
		</dd>
	</>
);

const NaturalisedStatus = ({ status }: { status: string | null }) => {
	switch (status) {
		case "A":
			return (
				<>
					<FaStar
						className="inline-block h-[1em] w-auto align-[-0.125em]"
						aria-hidden
					/>{" "}
					Alien to Western Australia
				</>
			);
		case "M":
			return (
				<>
					<FaStarHalfStroke
						className="inline-block h-[1em] w-auto align-[-0.125em]"
						aria-hidden
					/>{" "}
					Mixed (Native in Part of Range, Naturalised Elsewhere)
				</>
			);
		case "U":
			return <>Uncertain</>;
		case "N":
			return <>Native to Western Australia</>;
		default:
			return null;
	}
};

const DISTRIBUTION_LAYERS: [AreaLayer, string][] = [
	["IBRA", "IBRA Regions"],
	["IBRA_SUB", "IBRA Subregions"],
	["IMCRA", "IMCRA Regions"],
	["LGA", "Local Government Areas (LGAs)"],
];

interface TaxonProfileViewProps {
	profile: TaxonProfile;
	/** Deepest map zoom, closer for viewers with full specimen access. */
	maxZoom?: number;
}

/** The body of a taxon profile: facts, description, map, photos and notes. */
export const TaxonProfileView = ({
	profile,
	maxZoom,
}: TaxonProfileViewProps) => {
	const { name, description, distribution, photos, keys } = profile;
	const brief = hasBrief(description);
	const speciesOrLower = name.rank_id >= 220;
	const code = name.conservation_code;
	const listed = hasConservationCode(code);
	const hasPhoto = photos.length > 0;
	const distributions = speciesOrLower
		? DISTRIBUTION_LAYERS.map(
				([layer, label]) =>
					[layer, label, distributionText(distribution, layer)] as const
			).filter(([, , text]) => text !== "")
		: [];
	return (
		<>
			{!name.is_current && (
				<WarningAlert className="mb-12">
					<p>
						This name is not current.{" "}
						<Link to={`/search/current/${name.id}`}>
							Find out more information on related names
						</Link>
						.
					</p>
				</WarningAlert>
			)}
			<div className="-mx-3 flex flex-wrap">
				<div
					className={cn(
						"w-full px-3",
						brief ? "lg:w-6/12 xl:w-5/12" : "flex-1 basis-0"
					)}
				>
					<dl className="-mx-3 mb-4 flex flex-wrap pl-0">
						{name.reference && (
							<Fact term="Reference" brief={brief}>
								{name.reference}
							</Fact>
						)}
						{speciesOrLower && (
							<>
								<Fact term="Conservation Code" brief={brief}>
									<Link
										to="/help/conservation-codes"
										title={`Find out more about ${listed ? `conservation code ${code}` : "our conservation codes"}`}
									>
										{conservationCodeLabel(code)}
									</Link>
									{code === "T" && (
										<div className="text-sm text-fb-muted">
											A taxon name retains its ‘Threatened’ status until a new
											name has been officially endorsed and appears in the
											Gazettal Notice.
										</div>
									)}
								</Fact>
								<Fact term="Naturalised Status" brief={brief}>
									<NaturalisedStatus status={name.naturalised_status} />
								</Fact>
							</>
						)}
						<Fact term="Name Status" brief={brief}>
							<Link to={`/search/current/${name.id}`}>
								{name.is_current ? "Current" : "Not Current"}
							</Link>
						</Fact>
					</dl>
				</div>
				{brief && (
					<div className="w-full px-3 lg:w-6/12 xl:w-7/12">
						<div className="mt-6 mb-12 text-justify text-xl lg:mt-0">
							<p className="mb-0">{briefDescription(description)}</p>
							{description?.updated_by && (
								<footer className="mt-1 text-right text-base text-[#6c757d]">
									{description.updated_by}, Descriptive Catalogue
									{description.updated_on &&
										`, ${formatLongDate(new Date(description.updated_on))}`}
								</footer>
							)}
						</div>
					</div>
				)}
			</div>
			<div className="-mx-3 flex flex-wrap">
				<div
					className={cn(
						"w-full px-3",
						hasPhoto ? "lg:w-6/12" : "flex-1 basis-0"
					)}
				>
					<DistributionMap
						nameId={name.id}
						speciesOrLower={speciesOrLower}
						maxZoom={maxZoom}
					/>
				</div>
				{hasPhoto && (
					<div className="w-full px-3 lg:w-6/12">
						<PhotoFigures photos={photos} fullName={name.full_name} />
					</div>
				)}
			</div>
			{description?.body && (
				<div className="mt-8 mb-6">
					<h2 className="mb-4">Scientific Description</h2>
					<SafeHtml as="div" html={description.body} />
					{description.compiler && (
						<footer className="mt-1 text-right text-base text-[#6c757d]">
							{description.compiler}
							{description.modified_on &&
								`, ${formatLongDate(new Date(description.modified_on))}`}
						</footer>
					)}
				</div>
			)}
			{distributions.length > 0 && (
				<div id="distribution" className="mt-8">
					<h2>Distribution</h2>
					<dl className="-mx-3 mb-4 flex flex-wrap pl-0">
						{distributions.map(([layer, label, text]) => (
							<Fragment key={layer}>
								<dt className="w-full px-3 sm:w-4/12 md:w-3/12 xl:w-2/12">
									{label}
								</dt>
								<dd
									className={cn(
										"w-full px-3 sm:w-8/12 md:w-9/12 xl:w-10/12",
										layer === "LGA" ? "mb-0" : "mb-1"
									)}
								>
									{text}
								</dd>
							</Fragment>
						))}
					</dl>
				</div>
			)}
			{keys.length > 0 && (
				<>
					<h2>Keys</h2>
					<div className="mb-12">
						{keys.map((key) => (
							<div
								key={key.id}
								className="mb-4 flex flex-col rounded-fb-lg border border-black/[0.176] bg-white"
							>
								<div className="p-4">
									<h3 className="mt-0 mb-2 text-[calc(1.25833rem+0.09996vw)] xl:text-[1.3333rem]">
										{key.title}
									</h3>
								</div>
								<div className="border-t border-black/[0.176] bg-[rgba(33,37,41,0.03)] px-4 py-2">
									<Link
										to={`/keys/taxon/${name.id}`}
										className={fbButton("primary")}
									>
										Run
									</Link>
								</div>
							</div>
						))}
					</div>
				</>
			)}
			{profile.weed_note && (
				<div className="mt-8 mb-6">
					<h2 className="mb-4">
						Management Notes (for the{" "}
						<Link className="text-fb-dark" to="/projects/swanweeds">
							Swan NRM Region
						</Link>
						)
					</h2>
					<SafeHtml
						as="div"
						html={profile.weed_note}
						className="[&>p:last-of-type]:mb-0"
					/>
					<footer className="mt-1 text-right text-base text-[#6c757d]">
						{profile.weed_note_compiler && (
							<>
								{profile.weed_note_compiler}
								{profile.weed_note_modified_on &&
									`, ${formatLongDate(new Date(profile.weed_note_modified_on))}`}
								<br />
							</>
						)}
						<Link to="/projects/swanweeds">
							Project information and acknowledgements
						</Link>
					</footer>
				</div>
			)}
		</>
	);
};
