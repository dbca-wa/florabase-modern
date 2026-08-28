import { useState } from "react";
import { Link } from "react-router";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { useNuytsiaHome } from "@/features/nuytsia";
import { NuytsiaSidebar } from "./components/NuytsiaSidebar";
import { formatPublishedDate } from "./nuytsia.format";

const NuytsiaHomePage = () => {
	const [showExtras, setShowExtras] = useState(false);
	const { data, isLoading, isError } = useNuytsiaHome();

	const currentIssue = data?.current_issue ?? null;
	const journalCoverImage = "/images/nuytsia-cover.jpg";

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Lead paragraph with collapsible content */}
					<p className="lead">
						<em>Nuytsia</em> is an open access, peer-reviewed
						journal that publishes original papers on the
						systematics, taxonomy and nomenclature of Australian
						(particularly Western Australian) plants, algae and
						fungi, especially descriptions of taxa, revisions,
						identification guides, nomenclatural and taxonomic
						issues, systematic analyses and classifications,
						censuses, and information on invasive species.
						<Button
							variant="outline"
							size="sm"
							className="ms-2 min-h-[44px] touch-manipulation"
							onClick={() => setShowExtras(!showExtras)}
						>
							{showExtras ? "Less" : "More"}
						</Button>
					</p>

					{/* Collapsible extra content */}
					{showExtras && (
						<Card className="mb-3">
							<CardContent className="p-4">
								<p className="card-text">
									<em>Nuytsia</em> was founded in 1970 and is
									named after{" "}
									<em>
										<a
											href="/browse/profile/2401"
											className="text-blue-600 underline"
										>
											Nuytsia floribunda
										</a>
									</em>{" "}
									(Christmas Tree; Moodjar; Kaanya Tree), an
									arborescent root hemiparasite endemic to
									south-west Western Australia that is of
									cultural significance to Noongar Aborigines.
									One-fifth of all published native plant
									names for Western Australia have been
									formally established in the journal,
									including over one-quarter of the
									conservation-listed taxa in the State. Refer
									to the{" "}
									<a
										href="/nuytsia/issues"
										className="text-blue-600 underline"
									>
										cumulative index
									</a>{" "}
									to scientific names published in Nuytsia for
									details, and to the{" "}
									<a
										href="https://doi.org/10.58828/nuy00989"
										className="text-blue-600 underline"
									>
										50th anniversary edition
									</a>{" "}
									for a synopsis of the journal's impact.
								</p>
								<p className="card-text">
									<em>Nuytsia</em> moved to a hybrid
									print/online publication model in 2013 and
									became an online-only publication in 2024.
									Papers are published electronically on
									Florabase by the Western Australian
									Herbarium and are freely available for
									download and distribution for{" "}
									<em>bona fide</em> scientific or educational
									use. The journal is also electronically
									available via the{" "}
									<a
										href="https://www.biodiversitylibrary.org/bibliography/128759"
										className="text-blue-600 underline"
									>
										Biodiversity Heritage Library
									</a>{" "}
									and{" "}
									<a
										href="https://library.dbca.wa.gov.au"
										className="text-blue-600 underline"
									>
										DBCA library
									</a>
									, and is also archived with the National
									edeposit database. Written permission to use
									and/or re-publish images and botanical
									illustrations must be obtained from the
									Managing{" "}
									<a
										href="mailto:nuytsia@dbca.wa.gov.au"
										className="text-blue-600 underline"
									>
										Editor
									</a>
									. A hard copy of each volume is no longer
									produced, and subscriptions no longer taken.
								</p>
								<p className="card-text">
									Opinions expressed by authors in articles
									published in <em>Nuytsia</em> are their own
									and do not necessarily represent the
									policies or views of the Department of
									Biodiversity, Conservation and Attractions.
								</p>
								<p className="card-text">
									© Copyright Department of Biodiversity,
									Conservation and Attractions. ISSN 0085-4417
									(print: 1970–2023); ISSN 2200-2790 (online).
								</p>
							</CardContent>
						</Card>
					)}

					{/* New to Nuytsia section */}
					<h2 className="mt-4 mb-3">
						New to <em>Nuytsia</em>
					</h2>

					{isLoading && <p>Loading the latest issue…</p>}

					{isError && (
						<p>The latest issue could not be loaded right now.</p>
					)}

					{!isLoading && !isError && currentIssue && (
						<div>
							{currentIssue.published_date && (
								<p className="mb-3">
									Published on{" "}
									{formatPublishedDate(
										currentIssue.published_date
									)}
									.
								</p>
							)}
							<p className="mb-3">
								Browse the latest articles in the current issue.
							</p>
							<Button asChild variant="outline">
								<Link
									to={`/nuytsia/issues/${currentIssue.id}`}
									className="min-h-[44px] touch-manipulation"
								>
									View current issue
								</Link>
							</Button>
						</div>
					)}

					{!isLoading && !isError && !currentIssue && (
						<p>There were no records found for your search.</p>
					)}
				</main>

				{/* Sidebar */}
				<div className="col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar
						journalCoverImage={journalCoverImage}
						currentPage="nuytsia-index"
					/>
				</div>
			</div>
		</div>
	);
};

export default NuytsiaHomePage;
