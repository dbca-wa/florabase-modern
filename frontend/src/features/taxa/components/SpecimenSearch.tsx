import { useMemo, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { FaStar } from "react-icons/fa6";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { cn } from "@/shared/utils";
import type { Specimen } from "@/shared/types";
import { useSpecimenSearch } from "../hooks/useSpecimens";
import {
	isEmptySpecimenSearch,
	specimenSearchDefaults,
	specimenSearchSchema,
	specimenSummary,
	specimenValuesFromParams,
	toSpecimenSearchParams,
	type SpecimenSearchOutput,
} from "../schemas/specimen-search.schema";
import {
	collectionDate,
	formatDecimalCoordinate,
	formatDms,
	identificationDate,
	identifierRole,
	mapLink,
	specimenBarcode,
} from "../utils/specimen-display.utils";
import { buildPageNav, pageLink, rowRange } from "../utils/search.utils";
import {
	CheckItem,
	Legend,
	Row,
	SelectField,
	TextField,
} from "./form-controls";
import { ResultPageNav } from "@/shared/components/navigation/ResultPageNav";
import { useSiteMetrics } from "@/shared/hooks/useSiteMetrics";
import { formatCount } from "@/shared/utils/number.utils";

const PAGE_SIZE = 20;
const AVH_URL = "https://avh.chah.org.au/";

const STATES = [
	"ACT",
	"NSW",
	"NT",
	"QLD",
	"SA",
	"TAS",
	"VIC",
	"WA",
	"",
	"TER",
	"EA",
].map((value) => ({
	value,
	label:
		{ TER: "Other territories", EA: "Not found in Australia" }[value] ?? value,
}));

/** The specimen search form; submitting it shows the matching sheets. */
const SpecimenSearchForm = ({
	values,
	valid,
}: {
	values: SpecimenSearchOutput;
	valid: boolean;
}) => {
	const navigate = useNavigate();
	const field = (
		id: keyof SpecimenSearchOutput,
		label: string,
		width: string,
		title: string
	) => ({
		id,
		label,
		width,
		title,
		valid,
		defaultValue: values[id],
	});
	const onSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const params = new URLSearchParams();
		new FormData(event.currentTarget).forEach((value, key) => {
			if (typeof value !== "string") return;
			if (value.trim() !== "" || key === "state") {
				params.append(key, value.trim());
			}
		});
		navigate(`/search/specimen?${params.toString()}`);
	};
	return (
		<form
			className="mb-4"
			action="/search/specimen"
			method="get"
			onSubmit={onSubmit}
		>
			<fieldset className="mb-4 min-w-0 p-0">
				<Legend>Identification</Legend>
				<Row className="clear-left mt-0">
					<TextField
						{...field(
							"genus",
							"Genus",
							"md:w-1/3",
							"Finds any specimen with an identification whose generic epithet matches this value."
						)}
					/>
					<TextField
						{...field(
							"species",
							"Species",
							"md:w-1/3",
							"Finds any specimen with an identification whose specific epithet matches this value."
						)}
					/>
					<TextField
						{...field(
							"infrasp",
							"Infraspecies",
							"md:w-1/3",
							"Finds any specimen with an identification whose infraspecific epithet matches this value."
						)}
					/>
				</Row>
			</fieldset>
			<fieldset className="mb-4 min-w-0 p-0">
				<Legend>Collector / ID</Legend>
				<Row className="clear-left mt-0">
					<TextField
						{...field(
							"collector",
							"Collector",
							"md:w-1/2",
							"Finds any specimen with a collector whose name matches this value."
						)}
					/>
					<TextField
						{...field(
							"collno",
							"Collector’s Number",
							"md:w-1/4",
							"Finds any specimen with a collector’s number that matches this value."
						)}
					/>
					<TextField
						{...field(
							"sheetno",
							"Sheet Number",
							"md:w-1/4",
							"Finds any specimen by its unique sheet number."
						)}
					/>
				</Row>
			</fieldset>
			<fieldset className="mb-4 min-w-0 p-0">
				<Legend>Location / Transfer</Legend>
				<Row className="clear-left mt-0">
					<TextField
						{...field(
							"locality",
							"Locality",
							"sm:w-1/2 lg:w-1/4 2xl:w-1/3",
							"Finds any specimen with a collection locality that matches this value."
						)}
					/>
					<SelectField
						{...field(
							"state",
							"State",
							"sm:w-1/2 lg:w-1/4 2xl:w-1/6",
							"Finds any specimen by the Australian state or territory in which it was found."
						)}
						options={STATES}
						blank={false}
					/>
					<TextField
						{...field(
							"origin",
							"Origin",
							"sm:w-1/2 lg:w-1/4",
							"Finds any PERTH specimen by the Index Herbariorum acronym of the herbarium from which the specimen originated."
						)}
					/>
					<TextField
						{...field(
							"duplicates",
							"Duplicates To",
							"sm:w-1/2 lg:w-1/4",
							"Finds any PERTH specimen by the Index Herbariorum acronym of an institution known to hold a duplicate of it."
						)}
					/>
				</Row>
			</fieldset>
			<fieldset className="mb-4 min-w-0 p-0">
				<legend className="sr-only">Report Type</legend>
				{[
					{ value: "sum", label: "Summary" },
					{ value: "all", label: "All Details" },
				].map((option) => (
					<CheckItem
						key={option.value}
						id={`type-${option.value}`}
						name="type"
						type="radio"
						value={option.value}
						checked={values.type === option.value}
						valid={valid}
					>
						{option.label}
					</CheckItem>
				))}
			</fieldset>
			<fieldset>
				<input type="submit" className={fbButton("primary")} value="Search" />{" "}
				<input type="reset" className={fbButton("secondary")} value="Reset" />
			</fieldset>
		</form>
	);
};

const Bold = ({ children }: { children: ReactNode }) => (
	<strong>{children}</strong>
);

const SpecimenName = ({ specimen }: { specimen: Specimen }) => (
	<>
		{specimen.is_alien && (
			<FaStar
				className="mr-1 inline-block h-[1em] w-auto align-[-0.125em]"
				aria-label="Alien"
			/>
		)}
		{specimen.name}
	</>
);

const SummaryEntry = ({ specimen }: { specimen: Specimen }) => {
	const date = collectionDate(specimen);
	return (
		<div>
			<p className="mb-4">
				<Link
					to={`/search/specimen?id=${specimen.id}&type=all`}
					title="Browse the full details for this sheet"
				>
					{specimenBarcode(specimen.id)}
				</Link>{" "}
				<SpecimenName specimen={specimen} />
				<br />
				{specimen.collector && (
					<>
						<Bold>Coll:</Bold> {specimen.collector}{" "}
					</>
				)}
				{specimen.collector_number && (
					<>
						<Bold>Coll No.:</Bold> {specimen.collector_number}{" "}
					</>
				)}
				{date && (
					<>
						<Bold>Date:</Bold> {date}
					</>
				)}
			</p>
		</div>
	);
};

const Detail = ({
	label,
	children,
	lineBreak = true,
}: {
	label: string;
	children: ReactNode;
	lineBreak?: boolean;
}) => (
	<>
		<Bold>{label}</Bold> {children}
		{lineBreak && <br />}
	</>
);

const DetailedEntry = ({ specimen }: { specimen: Specimen }) => {
	const detailed = specimen.can_see_detailed_locality;
	const hasCoordinate =
		specimen.latitude !== null && specimen.longitude !== null;
	const date = collectionDate(specimen);
	const identified = identificationDate(specimen);
	const code = specimen.conservation_code;
	return (
		<div className="mb-4 flex min-w-0 flex-col rounded-fb-lg border border-black/[0.176] bg-white break-words">
			<div className="p-4">
				<h3 className="mt-0 mb-2 font-heading text-2xl leading-[1.2] font-medium">
					{specimenBarcode(specimen.id)}
				</h3>
				<p className="mb-4">
					{specimen.name_id ? (
						<Link
							to={`/search/advanced?id=${specimen.name_id}`}
							title={`Find out more about ${specimen.name}`}
						>
							<SpecimenName specimen={specimen} />
						</Link>
					) : (
						<SpecimenName specimen={specimen} />
					)}
					<br />
					{specimen.higher_taxon}
				</p>
				<p className="mb-4">
					{specimen.notes && (
						<Detail label="Plant Description, Notes:">{specimen.notes}</Detail>
					)}
					{specimen.vegetation && (
						<Detail label="Vegetation:">{specimen.vegetation}</Detail>
					)}
					{specimen.biotope_text && (
						<Detail label="Site Description:">{specimen.biotope_text}</Detail>
					)}
					{specimen.frequency && (
						<Detail label="Frequency:">{specimen.frequency}</Detail>
					)}
					{detailed ? (
						<>
							{specimen.locality && (
								<Detail label="Locality:">{specimen.locality}</Detail>
							)}
							{hasCoordinate && (
								<>
									<Detail label="Location:">
										<a
											href={mapLink(specimen.latitude!, specimen.longitude!)}
											target="_blank"
											rel="noreferrer"
										>
											{formatDecimalCoordinate(
												specimen.latitude!,
												specimen.longitude!
											)}
										</a>{" "}
										{specimen.datum && `(${specimen.datum})`}
									</Detail>
									<Detail label="Location (DMS):">
										{formatDms(specimen.latitude!, ["N", "S"])}{" "}
										{formatDms(specimen.longitude!, ["E", "W"])}{" "}
										{specimen.datum && `(${specimen.datum})`}
									</Detail>
								</>
							)}
						</>
					) : (
						specimen.near_named_place && (
							<Detail label="Nearest Named Place:">
								{specimen.near_named_place}
							</Detail>
						)
					)}
					<Detail label="State:">{specimen.state}</Detail>
					{specimen.collector && (
						<Detail label="Collector:" lineBreak={false}>
							{specimen.collector}
						</Detail>
					)}
					{specimen.collector_number && (
						<Detail label="Coll No:">{specimen.collector_number}</Detail>
					)}
					{date && <Detail label="Collection Date:">{date}</Detail>}
					{code && (
						<Detail label="Conservation Code:" lineBreak={false}>
							{code}
						</Detail>
					)}
				</p>
				<p className="mb-0">
					{identified && (
						<>
							<Bold>
								{identifierRole(
									specimen.identifier_role ?? null,
									!!specimen.identifier
								)}
							</Bold>
							{specimen.identifier && ` ${specimen.identifier}`}{" "}
							<Bold>Date:</Bold> {identified}
							<br />
						</>
					)}
					{specimen.acquired_from && (
						<Detail label="Origin:">{specimen.acquired_from}</Detail>
					)}
					{specimen.duplicates_distributed_to && (
						<Detail label="Duplicates to:">
							{specimen.duplicates_distributed_to}
						</Detail>
					)}
					{specimen.record_basis && (
						<Detail label="Record Basis:">{specimen.record_basis}</Detail>
					)}
					{specimen.type_status && (
						<Detail label="Type Status:" lineBreak={false}>
							{specimen.type_status.toUpperCase()}
						</Detail>
					)}
				</p>
			</div>
		</div>
	);
};

const NothingFoundNotice = ({ children }: { children?: ReactNode }) => (
	<WarningAlert>
		<p>
			{children ?? (
				<>
					No specimens were found for your query. Please see{" "}
					<a href={AVH_URL}>AVH</a> to search specimens held at other
					Australasian herbaria.
				</>
			)}
		</p>
	</WarningAlert>
);

const Lead = () => {
	const { data } = useSiteMetrics();
	return (
		<p className="mb-4 text-xl font-light">
			The Specimen database contains over {formatCount(data?.specimen_count)}{" "}
			records of label and curatorial information from every specimen in the
			Western Australian Herbarium. To search the database, fill in any fields
			below and click on the Search button.
		</p>
	);
};

interface SpecimenSearchProps {
	params: URLSearchParams;
	/** A valid page number from the query string. */
	page: number;
}

/** The specimen search form, or the matching sheets when a query is supplied. */
export const SpecimenSearch = ({ params, page }: SpecimenSearchProps) => {
	const { pathname } = useLocation();
	const submitted = params.size > 0;
	const parsed = useMemo(
		() => specimenSearchSchema.safeParse(specimenValuesFromParams(params)),
		[params]
	);
	const values = !submitted
		? specimenSearchDefaults
		: parsed.success
			? parsed.data
			: specimenSearchDefaults;
	const empty = submitted && (!parsed.success || isEmptySpecimenSearch(values));
	const runSearch = submitted && !empty;
	const { data, isPending } = useSpecimenSearch(
		toSpecimenSearchParams(values, page, PAGE_SIZE),
		runSearch
	);
	const frame = (children: ReactNode) => (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Search the Herbarium Specimens</PageTitle>
				</Preamble>
			}
		>
			{children}
		</PageLayout>
	);
	const form = (notice?: ReactNode) =>
		frame(
			<>
				{notice}
				<Lead />
				{empty && (
					<WarningAlert variant="danger" title="Error" dismissible>
						<p>More search terms required, please try again.</p>
					</WarningAlert>
				)}
				<SpecimenSearchForm
					key={params.toString()}
					values={values}
					valid={submitted}
				/>
				<WarningAlert variant="info">
					<p>
						Alternatively, you can{" "}
						<Link to="/browse/family">browse the taxonomic hierarchy</Link> for
						information on plant families, genera and species.
					</p>
				</WarningAlert>
			</>
		);
	if (!runSearch) return form();
	if (isPending) {
		return (
			<PageLayout preamble={<Preamble>{null}</Preamble>}>{null}</PageLayout>
		);
	}
	if (!data || data.count === 0) {
		return form(<NothingFoundNotice />);
	}
	const { first, last } = rowRange(data.count, PAGE_SIZE, page);
	const nav = buildPageNav(data.count, PAGE_SIZE, page, (target) =>
		pageLink(pathname, params, target)
	);
	const summary = specimenSummary(values);
	return (
		<PageLayout preamble={<Preamble>{null}</Preamble>}>
			<h1 className="sr-only">Specimen search results</h1>
			<p className="mt-0 mb-12 text-fb-muted">
				Displaying records {first}–{last} of {data.count}
				{summary && <> for your search terms: {summary}</>}
			</p>
			<ResultPageNav nav={nav} />
			{values.type === "all" ? (
				<div className={cn("grid grid-cols-1 gap-x-6 md:grid-cols-2")}>
					{data.results.map((specimen) => (
						<DetailedEntry key={specimen.id} specimen={specimen} />
					))}
				</div>
			) : (
				data.results.map((specimen) => (
					<SummaryEntry key={specimen.id} specimen={specimen} />
				))
			)}
			<ResultPageNav nav={nav} label="Result navigation, end of results" />
		</PageLayout>
	);
};
