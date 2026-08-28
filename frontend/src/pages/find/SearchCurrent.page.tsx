import { useParams, Link } from "react-router";
import { Button } from "@/shared/components/ui/button";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { ScientificName } from "@/shared/components/ScientificName";
import { useName } from "@/features/taxa";

// Cross-reference / synonymy links between names are not yet part of the name
// contract, so the relationship table only renders when such data is present.
interface CrossReferenceEntry {
	browse_backward_link?: string;
	browse_backward_title?: string;
	browse_forward_link?: string;
	browse_forward_title?: string;
	message: string;
	comment?: string;
}

const glossaryTerms = [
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
		definition:
			"The name is accepted for use in the Western Australian Flora.",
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

const SearchCurrent = () => {
	const { id } = useParams<{ id: string }>();
	const { data: name, isPending, isError, error } = useName(id);

	// No cross-reference data source exists yet; keep the table wiring but leave
	// the list empty so it only appears once the backend supplies relationships.
	const crossReferences: CrossReferenceEntry[] = [];

	return (
		<main id="main-content" className="col">
			{isPending && (
				<p className="text-gray-600 py-8" role="status">
					Loading name details…
				</p>
			)}

			{isError && (
				<Alert className="mb-6 border-red-300 bg-red-50">
					<AlertDescription className="text-red-800">
						{error.message ||
							"Something went wrong loading this name."}
					</AlertDescription>
				</Alert>
			)}

			{name && (
				<div className="mb-6">
					<h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">
						<Link
							to={`/browse/profile/${name.id}`}
							className="text-blue-600 hover:text-blue-800 underline"
							title="View name details and related information for this name"
						>
							<ScientificName name={name} />
						</Link>
					</h2>
					<p className="text-lg font-light text-gray-700 mb-4">
						This name is{" "}
						<strong>
							{name.is_current ? "current" : "not current"}
						</strong>
						.
					</p>
				</div>
			)}

			{crossReferences.length > 0 && (
				<div className="hidden lg:block mb-8">
					<table className="w-full border-collapse bg-white border border-gray-200 rounded-lg overflow-hidden">
						<thead className="bg-gray-50">
							<tr>
								<th className="p-4 text-left font-medium text-gray-900 border-b border-gray-200">
									Browse
									<br />
									Backward
								</th>
								<th className="p-4 text-left font-medium text-gray-900 border-b border-gray-200">
									Note
								</th>
								<th className="p-4 text-left font-medium text-gray-900 border-b border-gray-200">
									Browse
									<br />
									Forward
								</th>
							</tr>
						</thead>
						<tbody>
							{crossReferences.map((entry, index) => (
								<tr
									key={index}
									className="border-b border-gray-200 last:border-b-0"
								>
									<td className="p-4 text-center">
										{entry.browse_backward_link ? (
											<Button
												variant="default"
												size="sm"
												className="min-h-[44px] min-w-[44px] touch-manipulation"
												asChild
											>
												<Link
													to={
														entry.browse_backward_link
													}
													title={
														entry.browse_backward_title
													}
												>
													<i className="fa-solid fa-chevron-left"></i>
												</Link>
											</Button>
										) : (
											<span>&nbsp;</span>
										)}
									</td>
									<td className="p-4">
										<p className="text-gray-800 mb-2">
											{entry.message}
										</p>
										{entry.comment && (
											<p className="text-sm">
												<span className="inline-block bg-gray-600 text-white px-2 py-1 rounded text-xs font-medium mr-2">
													Reason
												</span>
												<em className="text-gray-700">
													{entry.comment}
												</em>
											</p>
										)}
									</td>
									<td className="p-4 text-center">
										{entry.browse_forward_link ? (
											<Button
												variant="default"
												size="sm"
												className="min-h-[44px] min-w-[44px] touch-manipulation"
												asChild
											>
												<Link
													to={
														entry.browse_forward_link
													}
													title={
														entry.browse_forward_title
													}
												>
													<i className="fa-solid fa-chevron-right"></i>
												</Link>
											</Button>
										) : (
											<span>&nbsp;</span>
										)}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}

			<div className="mt-8">
				<h3 className="text-xl font-semibold text-gray-900 mb-4">
					What do the terms mean?
				</h3>
				<dl className="space-y-4">
					{glossaryTerms.map((item) => (
						<div
							key={item.term}
							className="border-b border-gray-200 pb-4 last:border-b-0"
						>
							<dt className="font-medium text-gray-900 mb-2">
								{item.term}
							</dt>
							<dd className="text-gray-700 leading-relaxed">
								{item.definition}
							</dd>
						</div>
					))}
				</dl>
				<p className="mt-6 text-gray-600">
					See also: A longer explanation of these and other terms in
					our{" "}
					<Link
						to="/help/names"
						className="text-blue-600 hover:text-blue-800 underline"
					>
						Plant Names Primer
					</Link>
					.
				</p>
			</div>

			<div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
				<p className="text-sm text-yellow-800">
					<strong>Note:</strong> Conservation codes and threatened
					status information is current as of the last database
					update. For the most current information, please refer to
					the official conservation listings.
				</p>
			</div>
		</main>
	);
};

export default SearchCurrent;
