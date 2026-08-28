import { useMemo, useState } from "react";
import { Link } from "react-router";
import type { NuytsiaIssue, NuytsiaVolume } from "@/shared/types";
import { useNuytsiaHome, useNuytsiaIssues } from "@/features/nuytsia";
import { NuytsiaSidebar } from "./components/NuytsiaSidebar";
import { formatPublishedDate } from "./nuytsia.format";

interface VolumeGroup {
	volume: NuytsiaVolume | null;
	volumeId: number;
	issues: NuytsiaIssue[];
}

// Group issues under their parent volume, most recent volume first.
const groupIssuesByVolume = (
	issues: NuytsiaIssue[],
	volumes: NuytsiaVolume[]
): VolumeGroup[] => {
	const volumeById = new Map(volumes.map((v) => [v.id, v]));
	const groups = new Map<number, VolumeGroup>();

	for (const issue of issues) {
		const existing = groups.get(issue.volume_id);
		if (existing) {
			existing.issues.push(issue);
		} else {
			groups.set(issue.volume_id, {
				volume: volumeById.get(issue.volume_id) ?? null,
				volumeId: issue.volume_id,
				issues: [issue],
			});
		}
	}

	return [...groups.values()].sort(
		(a, b) => (b.volume?.number ?? 0) - (a.volume?.number ?? 0)
	);
};

const NuytsiaIssuesPage = () => {
	const [expandedVolume, setExpandedVolume] = useState<number | null>(null);

	const {
		data: issuePage,
		isLoading: isLoadingIssues,
		isError: isIssuesError,
	} = useNuytsiaIssues();
	const { data: home } = useNuytsiaHome();

	const volumeGroups = useMemo(
		() =>
			groupIssuesByVolume(
				issuePage?.results ?? [],
				home?.volumes ?? []
			),
		[issuePage, home]
	);

	const journalCoverImage = "/images/nuytsia-cover.jpg";

	const toggleVolume = (volumeId: number) => {
		setExpandedVolume(expandedVolume === volumeId ? null : volumeId);
	};

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Page Title */}
					<h2 className="display-6 mb-4">All Issues</h2>

					{isLoadingIssues && <p>Loading issues…</p>}

					{isIssuesError && (
						<p>Issues could not be loaded right now.</p>
					)}

					{!isLoadingIssues &&
						!isIssuesError &&
						volumeGroups.length === 0 && (
							<p>There were no records found for your search.</p>
						)}

					{!isLoadingIssues &&
						!isIssuesError &&
						volumeGroups.length > 0 && (
							<div
								className="accordion"
								id="nuytsia-issues-accordion"
							>
								{volumeGroups.map((group) => {
									const isExpanded =
										expandedVolume === group.volumeId;
									const volumeNumber =
										group.volume?.number ??
										group.volumeId;
									return (
										<div
											key={group.volumeId}
											className="accordion-item"
										>
											<h2 className="accordion-header">
												<button
													className={`accordion-button ${
														!isExpanded
															? "collapsed"
															: ""
													} min-h-[44px] touch-manipulation`}
													type="button"
													onClick={() =>
														toggleVolume(
															group.volumeId
														)
													}
													aria-expanded={isExpanded}
													aria-controls={`accordion-${group.volumeId}`}
												>
													Volume {volumeNumber}
													{group.volume?.year && (
														<span className="ms-2 text-muted">
															({group.volume.year}
															)
														</span>
													)}
												</button>
											</h2>
											<div
												id={`accordion-${group.volumeId}`}
												className={`accordion-collapse collapse ${
													isExpanded ? "show" : ""
												}`}
											>
												<div className="accordion-body">
													<ul className="list-group list-group-flush mb-3">
														{group.issues.map(
															(issue) => (
																<li
																	key={
																		issue.id
																	}
																	className="list-group-item"
																>
																	<Link
																		to={`/nuytsia/issues/${issue.id}`}
																		className="text-reset text-decoration-hover d-block min-h-[44px] py-2"
																	>
																		<strong>
																			Number{" "}
																			{
																				issue.number
																			}
																		</strong>
																		{issue.published_date && (
																			<>
																				<br />
																				{formatPublishedDate(
																					issue.published_date
																				)}
																			</>
																		)}
																	</Link>
																</li>
															)
														)}
													</ul>
												</div>
											</div>
										</div>
									);
								})}
							</div>
						)}
				</main>

				{/* Sidebar */}
				<div className="col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar
						journalCoverImage={journalCoverImage}
						currentPage="nuytsia-issues"
					/>
				</div>
			</div>
		</div>
	);
};

export default NuytsiaIssuesPage;
