import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";

interface SearchResultEntry {
	id: string;
	full_name: string;
	format_html: string;
	vernacular_name?: string;
	reference?: string;
	editor?: string;
	is_current: boolean;
	row_classes: string;
	row_hierarchy_nav: string;
	button_threatened_or_alien?: string;
	button_photo?: string;
	button_profile?: string;
	button_key?: string;
	button_specimen?: string;
}

interface PaginationItem {
	text: string;
	link: string;
	active?: string;
}

interface NavigationData {
	previous?: {
		link: string;
	};
	next?: {
		link: string;
	};
	items: PaginationItem[];
}

interface SearchResultData {
	do_swan_weeds_note: boolean;
	do_navigation: boolean;
	first_row: number;
	last_row: number;
	row_count: number;
	form?: string;
	has_entries: boolean;
	entries: SearchResultEntry[];
	nav: NavigationData;
}

const SearchNameResult: React.FC = () => {
	const [searchParams] = useSearchParams();
	const query = searchParams.get("q") || "";

	// Mock data - in real implementation, this would come from API
	const resultData: SearchResultData = {
		do_swan_weeds_note: false,
		do_navigation: true,
		first_row: 1,
		last_row: 25,
		row_count: 156,
		form: query || "Acacia",
		has_entries: true,
		entries: [
			{
				id: "1",
				full_name: "Acacia Mill.",
				format_html: "<em>Acacia</em> Mill.",
				is_current: true,
				row_classes: "genus-row",
				row_hierarchy_nav: '<span class="hierarchy-indent">└</span>',
				button_profile:
					'<a class="btn btn-primary" href="/browse/profile/1" title="View profile for Acacia Mill."><i class="fa-duotone fa-leaf fa-fw"></i></a>',
				button_key:
					'<a class="btn btn-primary" href="/keys/acacia" title="Identification key for Acacia Mill."><i class="fa-duotone fa-key fa-fw"></i></a>',
			},
			{
				id: "2",
				full_name: "Acacia acuminata Benth.",
				format_html: "<em>Acacia acuminata</em> Benth.",
				vernacular_name: "Raspberry Jam Wattle",
				reference: "London J. Bot. 1: 377 (1842)",
				editor: "B.R. Maslin",
				is_current: true,
				row_classes: "species-row",
				row_hierarchy_nav: '<span class="hierarchy-indent">  └</span>',
				button_threatened_or_alien:
					'<span class="btn btn-success" title="Native to Western Australia"><i class="fa-duotone fa-leaf fa-fw"></i></span>',
				button_photo:
					'<a class="btn btn-primary" href="/browse/image/2" title="View photos for Acacia acuminata Benth."><i class="fa-duotone fa-camera fa-fw"></i></a>',
				button_profile:
					'<a class="btn btn-primary" href="/browse/profile/2" title="View profile for Acacia acuminata Benth."><i class="fa-duotone fa-leaf fa-fw"></i></a>',
				button_specimen:
					'<a class="btn btn-primary" href="/search/specimen/?name=Acacia+acuminata" title="Search herbarium specimens for Acacia acuminata Benth."><i class="fa-duotone fa-seedling fa-fw"></i></a>',
			},
			{
				id: "3",
				full_name: "Acacia ancistrocarpa Maiden & Blakely",
				format_html: "<em>Acacia ancistrocarpa</em> Maiden & Blakely",
				reference:
					"J. & Proc. Roy. Soc. New South Wales 62: 343 (1928)",
				is_current: false,
				row_classes: "species-row not-current",
				row_hierarchy_nav: '<span class="hierarchy-indent">  └</span>',
				button_profile:
					'<a class="btn btn-primary" href="/browse/profile/3" title="View profile for Acacia ancistrocarpa Maiden & Blakely"><i class="fa-duotone fa-leaf fa-fw"></i></a>',
			},
		],
		nav: {
			previous: {
				link: "/search/name?q=Acacia&page=0",
			},
			items: [
				{
					text: "1",
					link: "/search/name?q=Acacia&page=1",
					active: "active",
				},
				{ text: "2", link: "/search/name?q=Acacia&page=2" },
				{ text: "3", link: "/search/name?q=Acacia&page=3" },
				{ text: "...", link: "#" },
				{ text: "7", link: "/search/name?q=Acacia&page=7" },
			],
			next: {
				link: "/search/name?q=Acacia&page=2",
			},
		},
	};

	const renderActionButtons = (entry: SearchResultEntry) => {
		const buttons = [];

		// Threatened/Alien status button
		if (entry.button_threatened_or_alien) {
			buttons.push(
				<span
					key="status"
					className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 bg-green-600 text-white rounded-md"
					title="Native to Western Australia"
				>
					<i className="fa-duotone fa-leaf fa-fw"></i>
				</span>
			);
		}

		// Fix name button
		buttons.push(
			<Button
				key="fix"
				variant="default"
				size="sm"
				className="min-h-[44px] min-w-[44px] touch-manipulation"
				asChild
			>
				<Link
					to={`/help/fixname/${entry.id}`}
					title={`Suggest a correction for ${entry.full_name}`}
				>
					<i className="fa-duotone fa-wrench fa-fw"></i>
				</Link>
			</Button>
		);

		// Current status button
		buttons.push(
			<Button
				key="current"
				variant="default"
				size="sm"
				className="min-h-[44px] min-w-[44px] touch-manipulation"
				asChild
			>
				<Link
					to={`/search/current/${entry.id}`}
					title={`${entry.full_name} is${
						entry.is_current ? "" : " not"
					} current`}
				>
					<i
						className={`fa-duotone fa-${
							entry.is_current ? "shield-check" : "xmark"
						} fa-fw`}
					></i>
				</Link>
			</Button>
		);

		// Photo button
		if (entry.button_photo) {
			buttons.push(
				<Button
					key="photo"
					variant="default"
					size="sm"
					className="min-h-[44px] min-w-[44px] touch-manipulation"
					asChild
				>
					<Link
						to={`/browse/image/${entry.id}`}
						title={`View photos for ${entry.full_name}`}
					>
						<i className="fa-duotone fa-camera fa-fw"></i>
					</Link>
				</Button>
			);
		}

		// Profile button
		if (entry.button_profile) {
			buttons.push(
				<Button
					key="profile"
					variant="default"
					size="sm"
					className="min-h-[44px] min-w-[44px] touch-manipulation"
					asChild
				>
					<Link
						to={`/browse/profile/${entry.id}`}
						title={`View profile for ${entry.full_name}`}
					>
						<i className="fa-duotone fa-leaf fa-fw"></i>
					</Link>
				</Button>
			);
		}

		// Key button
		if (entry.button_key) {
			buttons.push(
				<Button
					key="key"
					variant="default"
					size="sm"
					className="min-h-[44px] min-w-[44px] touch-manipulation"
					asChild
				>
					<Link
						to={`/keys/${entry.id}`}
						title={`Identification key for ${entry.full_name}`}
					>
						<i className="fa-duotone fa-key fa-fw"></i>
					</Link>
				</Button>
			);
		}

		// Specimen button
		if (entry.button_specimen) {
			buttons.push(
				<Button
					key="specimen"
					variant="default"
					size="sm"
					className="min-h-[44px] min-w-[44px] touch-manipulation"
					asChild
				>
					<Link
						to={`/search/specimen/?name=${encodeURIComponent(
							entry.full_name
						)}`}
						title={`Search herbarium specimens for ${entry.full_name}`}
					>
						<i className="fa-duotone fa-seedling fa-fw"></i>
					</Link>
				</Button>
			);
		}

		return buttons;
	};

	const renderPagination = () => (
		<nav aria-label="Result navigation" className="mb-4">
			<ul className="flex flex-wrap justify-center gap-1 sm:gap-2">
				{/* Previous button */}
				{resultData.nav.previous && (
					<li>
						<Link
							to={resultData.nav.previous.link}
							className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 text-blue-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50 touch-manipulation"
							title="Previous page"
							aria-label="Previous page"
						>
							<i className="fa-solid fa-chevron-left"></i>
						</Link>
					</li>
				)}

				{/* Page numbers */}
				{resultData.nav.items.map((item, index) => (
					<li key={index}>
						<Link
							to={item.link}
							className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 border rounded-md touch-manipulation ${
								item.active
									? "bg-blue-600 text-white border-blue-600"
									: "text-blue-600 bg-white border-gray-300 hover:bg-gray-50"
							}`}
							aria-current={item.active ? "page" : undefined}
						>
							{item.text}
						</Link>
					</li>
				))}

				{/* Next button */}
				{resultData.nav.next && (
					<li>
						<Link
							to={resultData.nav.next.link}
							className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 text-blue-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50 touch-manipulation"
							title="Next page"
							aria-label="Next page"
						>
							<i className="fa-solid fa-chevron-right"></i>
						</Link>
					</li>
				)}
			</ul>
		</nav>
	);

	return (
		<main id="main-content" className="col">
			{/* Swan Weeds Note */}
			{resultData.do_swan_weeds_note && (
				<p className="text-lg font-light text-gray-700 mb-6">
					This page contains a list of all taxa included in the{" "}
					<Link
						to="/projects/swanweeds/"
						className="text-blue-600 hover:text-blue-800 underline"
					>
						Swan Weeds Database
					</Link>
					.
				</p>
			)}

			{/* Navigation and Results Info */}
			{resultData.do_navigation && (
				<div className="mb-4">
					<p className="text-gray-600 text-sm sm:text-base mb-3">
						Displaying records {resultData.first_row}–
						{resultData.last_row} of {resultData.row_count}
						{resultData.form && (
							<>
								{" "}
								for your search terms:{" "}
								<strong>{resultData.form}</strong>
							</>
						)}
						<br />
						<Button
							variant="outline"
							className="mt-2 min-h-[44px] touch-manipulation"
							asChild
						>
							<Link to="/search/advanced">Search again</Link>
						</Button>
					</p>
					{renderPagination()}
				</div>
			)}

			{/* Results Table - Mobile Optimized */}
			{resultData.has_entries && (
				<div className="space-y-4 mb-6">
					{/* Desktop Table View */}
					<div className="hidden lg:block">
						<table className="w-full border-collapse bg-white border border-gray-200 rounded-lg overflow-hidden">
							<tbody>
								{resultData.entries.map((entry) => (
									<tr
										key={entry.id}
										className={`border-b border-gray-200 ${entry.row_classes}`}
									>
										<td className="p-3 w-8">
											<span
												className="text-gray-400 font-mono text-sm"
												dangerouslySetInnerHTML={{
													__html: entry.row_hierarchy_nav,
												}}
											/>
										</td>
										<td className="p-3">
											<div
												className="font-medium text-gray-900 mb-1"
												dangerouslySetInnerHTML={{
													__html: entry.format_html,
												}}
											/>
											{entry.vernacular_name && (
												<div className="text-green-700 font-medium text-sm mb-1">
													{entry.vernacular_name}
												</div>
											)}
											{entry.reference && (
												<div className="text-gray-600 text-sm break-words">
													{entry.editor &&
														`${entry.editor}, `}
													{entry.reference}
												</div>
											)}
										</td>
										<td className="p-3">
											<div className="flex flex-wrap gap-1 justify-end">
												{renderActionButtons(entry)}
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Mobile Card View */}
					<div className="lg:hidden space-y-4">
						{resultData.entries.map((entry) => (
							<div
								key={entry.id}
								className="bg-white border border-gray-200 rounded-lg p-4"
							>
								<div className="flex items-start gap-3 mb-3">
									<span
										className="text-gray-400 font-mono text-sm mt-1 flex-shrink-0"
										dangerouslySetInnerHTML={{
											__html: entry.row_hierarchy_nav,
										}}
									/>
									<div className="flex-1 min-w-0">
										<div
											className="font-medium text-gray-900 mb-1"
											dangerouslySetInnerHTML={{
												__html: entry.format_html,
											}}
										/>
										{entry.vernacular_name && (
											<div className="text-green-700 font-medium text-sm mb-1">
												{entry.vernacular_name}
											</div>
										)}
										{entry.reference && (
											<div className="text-gray-600 text-sm break-words">
												{entry.editor &&
													`${entry.editor}, `}
												{entry.reference}
											</div>
										)}
									</div>
								</div>
								<div className="flex flex-wrap gap-2 justify-center">
									{renderActionButtons(entry)}
								</div>
							</div>
						))}
					</div>
				</div>
			)}

			{/* Bottom Navigation */}
			{resultData.do_navigation && renderPagination()}

			{/* Action Buttons */}
			<div className="flex flex-col sm:flex-row gap-3 sm:justify-end mt-6">
				<Button
					variant="outline"
					className="min-h-[44px] touch-manipulation"
					asChild
				>
					<Link to="/search/advanced">Search again</Link>
				</Button>
				<Button
					variant="outline"
					className="min-h-[44px] touch-manipulation"
					asChild
				>
					<Link to="/help/searchicons">
						<i className="fa-duotone fa-question-circle fa-fw mr-2"></i>
						What are these icons?
					</Link>
				</Button>
			</div>

			{/* Rare Status Note */}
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

export default SearchNameResult;
