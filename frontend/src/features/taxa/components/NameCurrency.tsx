import { Fragment, type ReactNode } from "react";
import { Link } from "react-router";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { RareStatusNote } from "./RareStatusNote";
import { CensusName } from "./CensusName";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type {
	Name,
	NameCurrency as NameCurrencyData,
	XRef,
} from "@/shared/types";
import {
	backwardLink,
	currencyStatement,
	forwardLink,
	showNameComment,
} from "../utils/currency.utils";

const GLOSSARY: { term: string; definition: string }[] = [
	{
		term: "Backward Reference",
		definition:
			"References that link from new to old (e.g. back to the previous name), or from child to parent (e.g. back up the taxonomic hierarchy).",
	},
	{
		term: "Concept change",
		definition:
			"A taxon has been redefined by a newer publication, keeping the same name.",
	},
	{
		term: "Current",
		definition: "The name is accepted for use in the Western Australian Flora.",
	},
	{
		term: "Excluded name",
		definition:
			"A name has been referred to in literature but is not present in Western Australia. This is a special case of a misapplied name. One reference will be present for each exclusion.",
	},
	{
		term: "Formally Described",
		definition:
			"A name previously referred to informally with a manuscript or phrase name has subsequently been formally described.",
	},
	{
		term: "Forward Reference",
		definition:
			"References that link from old to new (e.g. forward to the new name), or from parent to child (e.g. down the taxonomic hierarchy).",
	},
	{
		term: "Misapplied name",
		definition:
			"A name has been used in literature that refers to one or more different taxa. One reference will be present for each taxon this name is misapplied against.",
	},
	{
		term: "Nomenclatural synonym",
		definition:
			"A taxon has changed its relationship to other taxa but the circumscription is the same. This is the case in a generic revision, where only the generic epithet (and perhaps the suffix used on the specific epithet) changed. One reference will be present for each taxon this name is nomenclaturally synonymous with.",
	},
	{
		term: "Not Current (or Non-current)",
		definition:
			"The name is not an accepted name for use in the Western Australian Flora",
	},
	{
		term: "Taxonomic synonym",
		definition:
			"A name is recognised to be referring to the same taxon as an earlier published name. One reference will be present for each taxon this name is taxonomically synonymous with.",
	},
];

const nameLink = (name: Name) => (
	<Link to={`/search/advanced?id=${name.id}`}>
		<CensusName name={name} />
	</Link>
);

const currentWord = (name: Name | null) =>
	name?.is_current ? "current" : "non-current";

/** The sentence describing one cross-reference from the viewpoint of a name. */
const Message = ({
	xref,
	nameId,
}: {
	xref: XRef;
	nameId: number;
}): ReactNode => {
	const old = <CensusName name={xref.old_name} />;
	const next = xref.new_name ? <CensusName name={xref.new_name} /> : null;
	if (xref.old_name.id === nameId) {
		switch (xref.xref_type) {
			case "ERR":
				return <>{old} is an error and should not be used.</>;
			case "EXC":
				return <>{old} is an excluded name.</>;
			case "FOR":
				return (
					<>
						{old} is formally published as the{" "}
						<strong>{currentWord(xref.new_name)}</strong> name {next}.
					</>
				);
			case "MIS":
				return (
					<>
						{old} has been misapplied against the{" "}
						<strong>{currentWord(xref.new_name)}</strong> name {next}.
					</>
				);
			case "OGV":
				return (
					<>
						{old} is incorrectly spelt, <strong>see</strong> {next}.
					</>
				);
			default:
				return (
					<>
						{old} is more recently known as{" "}
						<strong>{xref.new_name && nameLink(xref.new_name)}</strong>.
					</>
				);
		}
	}
	switch (xref.xref_type) {
		case "CON":
			return <>{old} is a taxonomic concept change.</>;
		case "ERR":
			return (
				<>
					{old} (NameId: {xref.old_name.id}) is an error and should not be used.
				</>
			);
		case "EXC":
			return <>Is an excluded name.</>;
		case "FOR":
			return (
				<>
					The <strong>non-current</strong> name {old} was formally published as{" "}
					{next}.
				</>
			);
		case "ISY":
			return <>{old} is an informal synonym.</>;
		case "NSY":
			return <>{old} is a nomenclatural synonym.</>;
		case "TSY":
			return <>{old} is a taxonomic synonym.</>;
		case "MIS":
			return (
				<>
					{old} is a misapplied name of {next}.
				</>
			);
		default:
			return (
				<>
					{old} is an incorrect spelling for {next}.
				</>
			);
	}
};

const Browse = ({
	to,
	title,
	direction,
}: {
	to: string | null;
	title: string;
	direction: "back" | "forward";
}) =>
	to ? (
		<Link to={to} className={fbButton("primary")} title={title}>
			{direction === "back" ? (
				<FaChevronLeft
					className="inline-block h-[1em] w-auto align-[-0.125em]"
					aria-hidden
				/>
			) : (
				<FaChevronRight
					className="inline-block h-[1em] w-auto align-[-0.125em]"
					aria-hidden
				/>
			)}
			<span className="sr-only">
				{direction === "back" ? "Browse backward" : "Browse forward"}
			</span>
		</Link>
	) : (
		<>&nbsp;</>
	);

const CELL = "border-b border-fb-border p-2";

/** A name's currency: the references that say why it is or is not current. */
export const NameCurrency = ({ data }: { data: NameCurrencyData }) => {
	const { name, cross_references: xrefs } = data;
	const hasMatches = xrefs.length > 0;
	const comment = showNameComment(name, data.comments, xrefs);
	const statement = currencyStatement(name.is_current, comment || hasMatches);
	return (
		<>
			<h2 className="mt-0 mb-6 font-heading text-[calc(1.325rem+0.9vw)] leading-[1.2] font-medium xl:text-[2rem]">
				<Link
					to={`/search/advanced?id=${name.id}`}
					title="View name details and related information for this name"
				>
					<CensusName name={name} />
				</Link>
			</h2>
			<p className="lead mb-4">
				This taxon name is <strong>{` ${statement.status}`}</strong>.{" "}
				{statement.followUp}
			</p>
			{comment && (
				<div className="mb-4 flex min-w-0 flex-col rounded-fb-lg border border-black/[0.176] bg-white break-words">
					<div className="p-4">
						<em>{data.comments}</em>
					</div>
				</div>
			)}
			{hasMatches && (
				<>
					<table className="mb-4 w-full border-collapse align-top text-black">
						<thead className="align-bottom">
							<tr>
								<th className={`${CELL} text-left`}>
									Browse
									<br />
									Backward
								</th>
								<th className={`${CELL} text-left`}>Note</th>
								<th className={`${CELL} text-left`}>
									Browse
									<br />
									Forward
								</th>
							</tr>
						</thead>
						<tbody className="align-top [&>tr:nth-of-type(odd)>td]:bg-black/5">
							{xrefs.map((xref) => {
								const back = backwardLink(xref, name.id);
								const forward = forwardLink(xref, name.id);
								return (
									<tr key={xref.id}>
										<td className={CELL}>
											<Browse
												to={back}
												direction="back"
												title={`Browse currency information for ${xref.old_name.full_name}`}
											/>
										</td>
										<td className={CELL}>
											<p className="mb-4">
												<Message xref={xref} nameId={name.id} />
											</p>
											{xref.comments && (
												<p className="mb-4">
													<span className="inline-block rounded-fb bg-fb-secondary px-[0.65em] py-[0.4em] align-baseline text-[0.75em] leading-none font-normal whitespace-nowrap text-white">
														Reason
													</span>{" "}
													<em>{xref.comments}</em>
												</p>
											)}
										</td>
										<td className={CELL}>
											<Browse
												to={forward}
												direction="forward"
												title={`Browse currency information for ${xref.new_name?.full_name ?? ""}`}
											/>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
					<h3 className="mt-12 mb-4 font-heading text-2xl leading-[1.2] font-medium text-fb-muted">
						What do the terms mean?
					</h3>
					<dl className="mb-4">
						{GLOSSARY.map((item) => (
							<Fragment key={item.term}>
								<dt className="font-bold">{item.term}</dt>
								<dd className="mb-2">{item.definition}</dd>
							</Fragment>
						))}
					</dl>
					<p className="mb-4">
						See also: A longer explanation of these and other terms in our{" "}
						<Link to="/help/names">Plant Names Primer</Link>.
					</p>
				</>
			)}
			<RareStatusNote />
		</>
	);
};
