import React from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";

interface NameEntry {
	id: string;
	formatHtml: string;
	currency_statement: string;
	do_name_comment: boolean;
	name_comment?: string;
}

interface CrossReferenceEntry {
	browse_backward_link?: string;
	browse_backward_title?: string;
	browse_forward_link?: string;
	browse_forward_title?: string;
	cross_reference_message: string;
	cross_reference_comment?: string;
}

interface SearchCurrentData {
	entry?: NameEntry;
	has_entries: boolean;
	entries: CrossReferenceEntry[];
}

const SearchCurrent: React.FC = () => {
	const { id } = useParams<{ id: string }>();

	// Mock data - in real implementation, this would come from API
	const currentData: SearchCurrentData = {
		entry: {
			id: id || "1",
			formatHtml: "<em>Acacia acuminata</em> Benth.",
			currency_statement: "This name is <strong>current</strong>.",
			do_name_comment: true,
			name_comment:
				"This species is widely distributed across southwestern Western Australia and is commonly known as Raspberry Jam Wattle due to the distinctive smell of its wood when cut.",
		},
		has_entries: true,
		entries: [
			{
				browse_backward_link: "/search/current/123",
				browse_backward_title: "View details for Acacia Mill.",
				cross_reference_message:
					'This name is a <strong>taxonomic synonym</strong> of <em><a href="/browse/profile/456">Acacia acuminata</a></em> Benth.',
				cross_reference_comment:
					"Name change due to priority rules in botanical nomenclature.",
				browse_forward_link: "/search/current/456",
				browse_forward_title:
					"View details for Acacia acuminata Benth.",
			},
			{
				cross_reference_message:
					"This name has undergone a <strong>concept change</strong> as defined in <em>Flora of Australia</em> vol. 11A (2001).",
				cross_reference_comment:
					"Circumscription narrowed to exclude populations now recognized as A. burkittii.",
				browse_forward_link: "/search/current/789",
				browse_forward_title:
					"View details for Acacia burkittii F.Muell.",
			},
			{
				browse_backward_link: "/search/current/321",
				browse_backward_title: "View details for Mimosa acuminata",
				cross_reference_message:
					"This is a <strong>nomenclatural synonym</strong> of the current name.",
				cross_reference_comment:
					"Generic transfer from Mimosa to Acacia following modern classification.",
			},
		],
	};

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

	return (
		<main id="main-content" className="col">
			{/* Main Entry Information */}
			{currentData.entry && (
				<div className="mb-6">
					<h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">
						<Link
							to={`/search/advanced?id=${currentData.entry.id}`}
							className="text-blue-600 hover:text-blue-800 underline"
							title="View name details and related information for this name"
							dangerouslySetInnerHTML={{
								__html: currentData.entry.formatHtml,
							}}
						/>
					</h2>
					<p
						className="text-lg font-light text-gray-700 mb-4"
						dangerouslySetInnerHTML={{
							__html: currentData.entry.currency_statement,
						}}
					/>

					{/* Name Comment */}
					{currentData.entry.do_name_comment &&
						currentData.entry.name_comment && (
							<div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
								<em className="text-gray-800">
									{currentData.entry.name_comment}
								</em>
							</div>
						)}
				</div>
			)}

			{/* Cross References Table */}
			{currentData.has_entries && (
				<>
					{/* Desktop Table View */}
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
								{currentData.entries.map((entry, index) => (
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
											<p
												className="text-gray-800 mb-2"
												dangerouslySetInnerHTML={{
													__html: entry.cross_reference_message,
												}}
											/>
											{entry.cross_reference_comment && (
												<p className="text-sm">
													<span className="inline-block bg-gray-600 text-white px-2 py-1 rounded text-xs font-medium mr-2">
														Reason
													</span>
													<em
														className="text-gray-700"
														dangerouslySetInnerHTML={{
															__html: entry.cross_reference_comment,
														}}
													/>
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

					{/* Mobile Card View */}
					<div className="lg:hidden space-y-4 mb-8">
						{currentData.entries.map((entry, index) => (
							<div
								key={index}
								className="bg-white border border-gray-200 rounded-lg p-4"
							>
								<div
									className="text-gray-800 mb-3"
									dangerouslySetInnerHTML={{
										__html: entry.cross_reference_message,
									}}
								/>
								{entry.cross_reference_comment && (
									<div className="mb-4">
										<span className="inline-block bg-gray-600 text-white px-2 py-1 rounded text-xs font-medium mr-2">
											Reason
										</span>
										<em
											className="text-gray-700 text-sm"
											dangerouslySetInnerHTML={{
												__html: entry.cross_reference_comment,
											}}
										/>
									</div>
								)}
								<div className="flex justify-between items-center gap-4">
									<div className="text-center">
										<div className="text-xs text-gray-500 mb-2">
											Browse Backward
										</div>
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
											<div className="min-h-[44px] min-w-[44px] flex items-center justify-center">
												<span className="text-gray-400">
													—
												</span>
											</div>
										)}
									</div>
									<div className="text-center">
										<div className="text-xs text-gray-500 mb-2">
											Browse Forward
										</div>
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
											<div className="min-h-[44px] min-w-[44px] flex items-center justify-center">
												<span className="text-gray-400">
													—
												</span>
											</div>
										)}
									</div>
								</div>
							</div>
						))}
					</div>

					{/* Glossary Section */}
					<div className="mt-8">
						<h3 className="text-xl font-semibold text-gray-900 mb-4">
							What do the terms mean?
						</h3>
						<dl className="space-y-4">
							{glossaryTerms.map((item, index) => (
								<div
									key={index}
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
							See also: A longer explanation of these and other
							terms in our{" "}
							<Link
								to="/help/names"
								className="text-blue-600 hover:text-blue-800 underline"
							>
								Plant Names Primer
							</Link>
							.
						</p>
					</div>
				</>
			)}

			{/* Rare Status Note */}
			<div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
				<p className="text-sm text-yellow-800">
					<strong>Note:</strong> Conservation codes and threatened
					status information is current as of the last database
					update. For the most current information, please refer to
					the official conservation listings.
				</p>
			</div>

			{/* Last Search Note */}
			<div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
				<p className="text-sm text-blue-800">
					<strong>Tip:</strong> Use the browser's back button to
					return to your previous search results, or start a new
					search from the search page.
				</p>
			</div>
		</main>
	);
};

export default SearchCurrent;
