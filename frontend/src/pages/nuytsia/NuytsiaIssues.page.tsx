import { useState, useEffect } from "react";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";

interface Issue {
	id: number;
	part?: number;
	pages: string;
	publication_date: string;
}

interface VolumeEntry {
	id: number;
	volume: number;
	current: boolean;
	issues: Issue[];
}

const NuytsiaIssuesPage = () => {
	const [expandedVolume, setExpandedVolume] = useState<number | null>(null);
	const [statistics, setStatistics] = useState({
		issues: 0,
		years: 0,
		papers: 0,
		taxa: 0,
	});

	// Mock data - in real app this would come from API
	const volumes: VolumeEntry[] = [
		{
			id: 34,
			volume: 34,
			current: true,
			issues: [
				{
					id: 341,
					part: 1,
					pages: "1-156",
					publication_date: "15 December 2023",
				},
			],
		},
		{
			id: 33,
			volume: 33,
			current: false,
			issues: [
				{
					id: 331,
					part: 1,
					pages: "1-234",
					publication_date: "20 December 2022",
				},
			],
		},
		{
			id: 32,
			volume: 32,
			current: false,
			issues: [
				{
					id: 321,
					part: 1,
					pages: "1-189",
					publication_date: "15 December 2021",
				},
			],
		},
		{
			id: 31,
			volume: 31,
			current: false,
			issues: [
				{
					id: 311,
					part: 1,
					pages: "1-267",
					publication_date: "18 December 2020",
				},
			],
		},
		{
			id: 30,
			volume: 30,
			current: false,
			issues: [
				{
					id: 301,
					part: 1,
					pages: "1-198",
					publication_date: "16 December 2019",
				},
			],
		},
	];

	const journalCoverImage = "/images/nuytsia-cover.jpg";

	// Calculate statistics on component mount
	useEffect(() => {
		const currentYear = new Date().getFullYear();
		const startYear = 1970; // Nuytsia founded in 1970
		const years = currentYear - startYear;

		// Mock calculations - in real app these would come from API
		const totalIssues = volumes.reduce(
			(sum, volume) => sum + volume.issues.length,
			0
		);
		const totalPapers = 1250; // Mock data
		const totalTaxa = 3500; // Mock data

		setStatistics({
			issues: totalIssues,
			years: years,
			papers: totalPapers,
			taxa: totalTaxa,
		});

		// Expand current volume by default
		const currentVolume = volumes.find((v) => v.current);
		if (currentVolume) {
			setExpandedVolume(currentVolume.id);
		}
	}, [volumes]);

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

					{/* Statistics Summary */}
					<div className="row mb-4">
						<div className="col-6 col-md-3 text-center">
							<div className="h4 text-primary">
								{statistics.issues}
							</div>
							<div className="small text-muted">issues</div>
						</div>
						<div className="col-6 col-md-3 text-center">
							<div className="h4 text-primary">
								{statistics.years}
							</div>
							<div className="small text-muted">years</div>
						</div>
						<div className="col-6 col-md-3 text-center">
							<div className="h4 text-primary">
								{statistics.papers}
							</div>
							<div className="small text-muted">papers</div>
						</div>
						<div className="col-6 col-md-3 text-center">
							<div className="h4 text-primary">
								{statistics.taxa}
							</div>
							<div className="small text-muted">taxa</div>
						</div>
					</div>

					{/* Issues Accordion */}
					<div className="accordion" id="nuytsia-issues-accordion">
						{volumes.map((volume) => (
							<div key={volume.id} className="accordion-item">
								<h2 className="accordion-header">
									<button
										className={`accordion-button ${
											expandedVolume !== volume.id
												? "collapsed"
												: ""
										} min-h-[44px] touch-manipulation`}
										type="button"
										onClick={() => toggleVolume(volume.id)}
										aria-expanded={
											expandedVolume === volume.id
										}
										aria-controls={`accordion-${volume.id}`}
									>
										Volume {volume.volume}
										{volume.current && (
											<span className="ms-2 text-muted">
												(Current Issue)
											</span>
										)}
									</button>
								</h2>
								<div
									id={`accordion-${volume.id}`}
									className={`accordion-collapse collapse ${
										expandedVolume === volume.id
											? "show"
											: ""
									}`}
								>
									<div className="accordion-body">
										{/* Issue List */}
										<ul className="list-group list-group-flush mb-3">
											{volume.issues.map((issue) => (
												<li
													key={issue.id}
													className="list-group-item"
												>
													<a
														href={`/nuytsia/issues/${issue.id}`}
														className="text-reset text-decoration-hover d-block min-h-[44px] py-2"
													>
														{issue.part && (
															<>
																<strong>
																	Number{" "}
																	{issue.part}
																</strong>
																<br />
															</>
														)}
														Pages {issue.pages},{" "}
														{issue.publication_date}
													</a>
												</li>
											))}
										</ul>

										{/* Volume Actions */}
										<div className="btn-group mb-3 flex flex-wrap gap-2 sm:gap-0">
											<Button
												variant="outline"
												className="min-h-[44px] touch-manipulation me-3"
												onClick={() =>
													(window.location.href = `/nuytsia/volumes/${volume.id}`)
												}
											>
												Full Volume {volume.volume}
											</Button>
											<Button
												variant="outline"
												className="min-h-[44px] touch-manipulation"
												onClick={() =>
													(window.location.href = `/search/advanced?reference=nuytsia+${volume.volume}:`)
												}
											>
												WA Taxa
											</Button>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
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

// Nuytsia Sidebar Component (reused)
const NuytsiaSidebar = ({
	journalCoverImage,
	currentPage,
}: {
	journalCoverImage: string;
	currentPage?: string;
}) => {
	return (
		<Card className="bg-light mt-5 mt-lg-0">
			<img
				src={journalCoverImage}
				className="img-fluid card-img-top"
				title="Current issue of Nuytsia"
				alt="Nuytsia journal cover"
				onError={(e) => {
					// Fallback for missing image
					e.currentTarget.src =
						"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjcwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5OdXl0c2lhIENvdmVyPC90ZXh0Pjwvc3ZnPg==";
				}}
			/>

			<div className="list-group list-group-flush border-top-0">
				<a
					href="/nuytsia/"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-index" ? "active" : ""
					}`}
				>
					<em>Nuytsia</em> Home
				</a>
				<a
					href="/nuytsia/current"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-current" ? "active" : ""
					}`}
				>
					Current Issue
				</a>
				<a
					href="/nuytsia/issues"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-issues" ? "active" : ""
					}`}
				>
					All Issues
				</a>
				<a
					href="/nuytsia/search"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-search" ? "active" : ""
					}`}
				>
					<strong>Search</strong> <em>Nuytsia</em>
				</a>
				<a
					href="/nuytsia/authors"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-authors" ? "active" : ""
					}`}
				>
					For Authors
				</a>
				<a
					href="/nuytsia/resources"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-resources" ? "active" : ""
					}`}
				>
					Other Resources
				</a>
				<a
					href="/nuytsia/contact"
					className={`list-group-item list-group-item-action ${
						currentPage === "nuytsia-contact" ? "active" : ""
					}`}
				>
					Contact <em>Nuytsia</em>
				</a>
			</div>

			<div className="d-flex mx-3 my-2">
				<div className="flex-shrink-0">
					<a
						className="text-reset"
						href="/nuytsia/news"
						title="Publication Alert news feed"
					>
						<i className="fa-solid fa-square-rss fa-2x"></i>
					</a>
				</div>
				<div className="flex-grow-1 ms-3">
					Subscribe to our{" "}
					<a href="/nuytsia/news" className="text-blue-600 underline">
						<strong>Publication Alert</strong> news feed
					</a>
					.
					<span className="small">
						(
						<a
							href="https://en.wikipedia.org/wiki/Web_feed"
							className="text-blue-600 underline"
						>
							What is this?
						</a>
						)
					</span>
				</div>
			</div>
		</Card>
	);
};

export default NuytsiaIssuesPage;
