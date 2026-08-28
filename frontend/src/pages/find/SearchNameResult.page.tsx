import { useMemo } from "react";
import { useSearchParams, Link } from "react-router";
import { Button } from "@/shared/components/ui/button";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { ScientificName } from "@/shared/components/ScientificName";
import { scientificNameText } from "@/shared/utils";
import type { Name } from "@/shared/types";
import { useNameSearch, paramsToSearchParams } from "@/features/taxa";

const PAGE_SIZE = 25;

const ActionButtons = ({ name }: { name: Name }) => {
	const label = scientificNameText(name);
	return (
		<div className="flex flex-wrap gap-1 justify-end">
			{name.conservation_code === null && !name.is_naturalised && (
				<span
					className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 bg-green-600 text-white rounded-md"
					title="Native to Western Australia"
				>
					<i className="fa-duotone fa-leaf fa-fw"></i>
				</span>
			)}
			<Button
				variant="default"
				size="sm"
				className="min-h-[44px] min-w-[44px] touch-manipulation"
				asChild
			>
				<Link
					to={`/help/fixname/${name.id}`}
					title={`Suggest a correction for ${label}`}
				>
					<i className="fa-duotone fa-wrench fa-fw"></i>
				</Link>
			</Button>
			<Button
				variant="default"
				size="sm"
				className="min-h-[44px] min-w-[44px] touch-manipulation"
				asChild
			>
				<Link
					to={`/search/current/${name.id}`}
					title={`${label} is${name.is_current ? "" : " not"} current`}
				>
					<i
						className={`fa-duotone fa-${
							name.is_current ? "shield-check" : "xmark"
						} fa-fw`}
					></i>
				</Link>
			</Button>
			{name.has_photo && (
				<Button
					variant="default"
					size="sm"
					className="min-h-[44px] min-w-[44px] touch-manipulation"
					asChild
				>
					<Link
						to={`/browse/image/${name.id}`}
						title={`View photos for ${label}`}
					>
						<i className="fa-duotone fa-camera fa-fw"></i>
					</Link>
				</Button>
			)}
			<Button
				variant="default"
				size="sm"
				className="min-h-[44px] min-w-[44px] touch-manipulation"
				asChild
			>
				<Link
					to={`/browse/profile/${name.id}`}
					title={`View profile for ${label}`}
				>
					<i className="fa-duotone fa-leaf fa-fw"></i>
				</Link>
			</Button>
			{name.has_key && (
				<Button
					variant="default"
					size="sm"
					className="min-h-[44px] min-w-[44px] touch-manipulation"
					asChild
				>
					<Link
						to={`/keys/${name.id}`}
						title={`Identification key for ${label}`}
					>
						<i className="fa-duotone fa-key fa-fw"></i>
					</Link>
				</Button>
			)}
			<Button
				variant="default"
				size="sm"
				className="min-h-[44px] min-w-[44px] touch-manipulation"
				asChild
			>
				<Link
					to={`/search/specimen?name_id=${name.id}`}
					title={`Search herbarium specimens for ${label}`}
				>
					<i className="fa-duotone fa-seedling fa-fw"></i>
				</Link>
			</Button>
		</div>
	);
};

const NameEntry = ({ name }: { name: Name }) => (
	<div className="font-medium text-gray-900 mb-1">
		<ScientificName name={name} />
	</div>
);

const SearchNameResult = () => {
	const [searchParams] = useSearchParams();

	const params = useMemo(
		() => ({
			...paramsToSearchParams(searchParams),
			page_size: PAGE_SIZE,
		}),
		[searchParams]
	);

	const { data, isPending, isError, error } = useNameSearch(params);

	const page = params.page ?? 1;
	const firstRow = data && data.count > 0 ? (page - 1) * PAGE_SIZE + 1 : 0;
	const lastRow = data ? Math.min(page * PAGE_SIZE, data.count) : 0;
	const totalPages = data ? Math.ceil(data.count / PAGE_SIZE) : 0;

	const buildPageLink = (targetPage: number) => {
		const next = new URLSearchParams(searchParams);
		next.set("page", String(targetPage));
		return `/search/name?${next.toString()}`;
	};

	return (
		<main id="main-content" className="col">
			{isPending && (
				<p className="text-gray-600 py-8" role="status">
					Loading results…
				</p>
			)}

			{isError && (
				<Alert className="mb-6 border-red-300 bg-red-50">
					<AlertDescription className="text-red-800">
						{error.message ||
							"Something went wrong loading the search results."}
					</AlertDescription>
				</Alert>
			)}

			{data && (
				<>
					<div className="mb-4">
						<p className="text-gray-600 text-sm sm:text-base mb-3">
							{data.count > 0 ? (
								<>
									Displaying records {firstRow}–{lastRow} of{" "}
									{data.count}
								</>
							) : (
								<>No matching records found.</>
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
					</div>

					{data.results.length > 0 && (
						<div className="space-y-4 mb-6">
							<div className="hidden lg:block">
								<table className="w-full border-collapse bg-white border border-gray-200 rounded-lg overflow-hidden">
									<tbody>
										{data.results.map((name) => (
											<tr
												key={name.id}
												className="border-b border-gray-200"
											>
												<td className="p-3">
													<NameEntry name={name} />
													{name.vernacular_name && (
														<div className="text-green-700 font-medium text-sm mb-1">
															{
																name.vernacular_name
															}
														</div>
													)}
													{name.family && (
														<div className="text-gray-600 text-sm break-words">
															{name.family}
														</div>
													)}
												</td>
												<td className="p-3">
													<ActionButtons
														name={name}
													/>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>

							<div className="lg:hidden space-y-4">
								{data.results.map((name) => (
									<div
										key={name.id}
										className="bg-white border border-gray-200 rounded-lg p-4"
									>
										<div className="mb-3">
											<NameEntry name={name} />
											{name.vernacular_name && (
												<div className="text-green-700 font-medium text-sm mb-1">
													{name.vernacular_name}
												</div>
											)}
											{name.family && (
												<div className="text-gray-600 text-sm break-words">
													{name.family}
												</div>
											)}
										</div>
										<ActionButtons name={name} />
									</div>
								))}
							</div>
						</div>
					)}

					{totalPages > 1 && (
						<nav
							aria-label="Result navigation"
							className="mb-4"
						>
							<ul className="flex flex-wrap justify-center gap-1 sm:gap-2">
								{page > 1 && (
									<li>
										<Link
											to={buildPageLink(page - 1)}
											className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 text-blue-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50 touch-manipulation"
											aria-label="Previous page"
										>
											<i className="fa-solid fa-chevron-left"></i>
										</Link>
									</li>
								)}
								{Array.from(
									{ length: totalPages },
									(_, index) => index + 1
								).map((pageNumber) => (
									<li key={pageNumber}>
										<Link
											to={buildPageLink(pageNumber)}
											className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 border rounded-md touch-manipulation ${
												pageNumber === page
													? "bg-blue-600 text-white border-blue-600"
													: "text-blue-600 bg-white border-gray-300 hover:bg-gray-50"
											}`}
											aria-current={
												pageNumber === page
													? "page"
													: undefined
											}
										>
											{pageNumber}
										</Link>
									</li>
								))}
								{page < totalPages && (
									<li>
										<Link
											to={buildPageLink(page + 1)}
											className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 text-blue-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50 touch-manipulation"
											aria-label="Next page"
										>
											<i className="fa-solid fa-chevron-right"></i>
										</Link>
									</li>
								)}
							</ul>
						</nav>
					)}
				</>
			)}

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
