import { Navigate, useParams } from "react-router";
import {
	buildDefinitions,
	buildStatisticsTable,
	buildYearNav,
	useStatisticsYear,
	useStatisticsYears,
} from "@/features/flora";
import { ResultPageNav } from "@/shared/components/navigation/ResultPageNav";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { cn } from "@/shared/utils";

const CELL = "p-1";

/** The flora statistics for one year, defaulting to the latest published. */
const FloraStatisticsPage = () => {
	const params = useParams();
	const { data: years, isError: yearsFailed } = useStatisticsYears();
	const latest = years ? years[years.length - 1] : undefined;
	const year = params.year ? Number(params.year) : latest;
	const known = years && year !== undefined && years.includes(year);
	const { data, isError } = useStatisticsYear(known ? year : undefined);

	if (years && !known) return <Navigate to="/404" replace />;

	const table = data ? buildStatisticsTable(data) : null;
	const unavailable = yearsFailed || isError;

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle subtitle={year ? `${year} Flora Statistics` : undefined}>
						Western Australian Flora Statistics
					</PageTitle>
				</Preamble>
			}
		>
			<p className="lead">
				Statistics for the Western Australian flora at or below the rank of
				species for all groups traditionally managed by herbaria, including
				vascular plants, algae, fungi, lichens, mosses and slime moulds.
			</p>
			{years && year !== undefined && (
				<ResultPageNav
					nav={buildYearNav(years, year)}
					label="Year navigation"
				/>
			)}
			{!table && !unavailable && <p>Loading..</p>}
			{unavailable && (
				<WarningAlert variant="info">
					<p>Data is not currently available</p>
				</WarningAlert>
			)}
			{data && data.data.length === 0 && (
				<WarningAlert variant="info">
					<p>{data.year} statistics are coming soon.</p>
				</WarningAlert>
			)}
			{table && data && data.data.length > 0 && (
				<div className="overflow-x-auto">
					<table className="mb-4 w-full border-collapse align-top text-fb-dark">
						<caption className="py-2 text-left text-fb-muted">
							<strong>Table 1.</strong> <strong>A</strong>: Algae;{" "}
							<strong>B</strong>: Bryophytes; <strong>Cr</strong>: Cryptogams;{" "}
							<strong>D</strong>: Dicotyledons; <strong>F</strong>: Fungi;{" "}
							<strong>G</strong> Gymnosperms; <strong>L</strong>: Lichens;{" "}
							<strong>Lw</strong> Liverworts; <strong>Mo</strong>:
							Monocotyledons; <strong>My</strong>: Myxomycetes;{" "}
							<strong>P</strong>: Pteridophytes; <strong>Va</strong>: Vascular
							Plants. A dash “<strong>-</strong>” indicates that no calculation
							was made for the statistic.
						</caption>
						<thead>
							<tr className="border-b-2 border-fb-dark">
								<th className={cn(CELL, "text-left")}>Statistic</th>
								{table.head.map((label) => (
									<th key={label} className={cn(CELL, "text-right")}>
										{label}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{table.rows.map((row) => (
								<tr
									key={row.id}
									className="border-t border-[#c2c2c2] last:border-b odd:bg-black/5"
								>
									<th scope="row" className={cn(CELL, "text-left")}>
										{row.name}
									</th>
									{row.cells.map((cell, index) => (
										<td key={index} className={cn(CELL, "text-right")}>
											{cell}
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
			<hr />
			<h2>Definitions</h2>
			<p>Definitions for terms used in the table above.</p>
			<dl>
				{data &&
					buildDefinitions(data).map((term) => (
						<div key={term.name}>
							<dt>{term.name}</dt>
							<dd>{term.text}</dd>
						</div>
					))}
			</dl>
		</PageLayout>
	);
};

export default FloraStatisticsPage;
