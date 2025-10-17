import { Card } from "@/shared/components/ui/card";

const NuytsiaAuthorsPage = () => {
	const journalCoverImage = "/images/nuytsia-cover.jpg";

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Page Title */}
					<h2 className="display-6 mb-4">For Authors</h2>

					{/* Content */}
					<div className="space-y-4">
						<p>
							<em>Nuytsia</em> is a peer-reviewed journal that
							publishes original papers and short communications
							on the systematics, taxonomy and nomenclature of
							Australian (particularly Western Australian) plants,
							algae and fungi. Descriptions of taxa, revisions,
							identification guides, nomenclatural and taxonomic
							issues, systematic analyses and classifications,
							censuses, and information on invasive species are
							all considered. Special issues with collected papers
							on a selected topic within the scope of the journal
							are occasionally published. Book reviews are not
							accepted.
						</p>

						<p>
							<em>Nuytsia</em> is an <strong>open access</strong>{" "}
							journal in which papers are made freely available.
							There are <strong>no page charges</strong>.
						</p>

						<p>
							When preparing a manuscript please consult our{" "}
							<strong>
								<a
									href="/nuytsia/documents/information-for-authors.docx"
									className="text-blue-600 underline"
								>
									Information for Authors
								</a>
							</strong>{" "}
							for detailed formatting guidance.{" "}
							<strong>
								Manuscripts must be prepared using the{" "}
								<a
									href="/nuytsia/documents/article-template.docx"
									className="text-blue-600 underline"
								>
									<em>Nuytsia</em> styles template
								</a>
							</strong>{" "}
							or{" "}
							<strong>
								<a
									href="/nuytsia/documents/short-communication-template.docx"
									className="text-blue-600 underline"
								>
									short communication template
								</a>
							</strong>{" "}
							and submitted electronically to the{" "}
							<a
								href="mailto:nuytsia@dbca.wa.gov.au"
								className="text-blue-600 underline"
							>
								Managing Editor
							</a>{" "}
							with a completed and signed{" "}
							<a
								href="/nuytsia/documents/submission-form.docx"
								className="text-blue-600 underline"
							>
								submission form
							</a>
							. Please refer to our{" "}
							<a
								href="/nuytsia/documents/ethical-authorship-guidelines.docx"
								className="text-blue-600 underline"
							>
								Ethical Authorship Guidelines
							</a>{" "}
							for further information. Note that short
							communications are usually concise (one to six pages
							in length) and as such are particularly useful for
							publishing one or two new taxa, typifications,
							updates or corrections to Flora treatments or
							revisions, and new records of native or weed species
							for Western Australia.
						</p>

						<p>
							<strong>
								Figures must be provided in a format suitable
								for emailing out to review
							</strong>{" "}
							(i.e. at a suitable resolution and either embedded
							at the end of the Word file, or provided as a single
							PDF file).
						</p>

						<p>
							Authors are also required to offer the names of two
							potential reviewers and provide their email
							addresses. In the spirit of reciprocity, submitting
							authors will be approached to review papers for{" "}
							<em>Nuytsia</em>.
						</p>

						<p>
							Submitted papers should not be under consideration
							for publication elsewhere. All papers are subject to
							peer review and the{" "}
							<a
								href="/nuytsia/contact"
								className="text-blue-600 underline"
							>
								Editorial Committee
							</a>{" "}
							reserves the right to reject papers.
						</p>
					</div>

					{/* Quick Links Section */}
					<div className="mt-5">
						<h3 className="h4 mb-3">Quick Links for Authors</h3>
						<div className="row row-cols-1 row-cols-md-2 g-3">
							<div className="col">
								<div className="list-group">
									<a
										href="/nuytsia/documents/information-for-authors.docx"
										className="list-group-item list-group-item-action d-flex justify-content-between align-items-center min-h-[44px]"
									>
										<span>Information for Authors</span>
										<i className="fa-solid fa-download"></i>
									</a>
									<a
										href="/nuytsia/documents/article-template.docx"
										className="list-group-item list-group-item-action d-flex justify-content-between align-items-center min-h-[44px]"
									>
										<span>Article Template</span>
										<i className="fa-solid fa-download"></i>
									</a>
									<a
										href="/nuytsia/documents/short-communication-template.docx"
										className="list-group-item list-group-item-action d-flex justify-content-between align-items-center min-h-[44px]"
									>
										<span>
											Short Communication Template
										</span>
										<i className="fa-solid fa-download"></i>
									</a>
								</div>
							</div>
							<div className="col">
								<div className="list-group">
									<a
										href="/nuytsia/documents/submission-form.docx"
										className="list-group-item list-group-item-action d-flex justify-content-between align-items-center min-h-[44px]"
									>
										<span>Submission Form</span>
										<i className="fa-solid fa-download"></i>
									</a>
									<a
										href="/nuytsia/documents/ethical-authorship-guidelines.docx"
										className="list-group-item list-group-item-action d-flex justify-content-between align-items-center min-h-[44px]"
									>
										<span>
											Ethical Authorship Guidelines
										</span>
										<i className="fa-solid fa-download"></i>
									</a>
									<a
										href="mailto:nuytsia@dbca.wa.gov.au"
										className="list-group-item list-group-item-action d-flex justify-content-between align-items-center min-h-[44px]"
									>
										<span>Contact Managing Editor</span>
										<i className="fa-solid fa-envelope"></i>
									</a>
								</div>
							</div>
						</div>
					</div>
				</main>

				{/* Sidebar */}
				<div className="col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar
						journalCoverImage={journalCoverImage}
						currentPage="nuytsia-authors"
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

export default NuytsiaAuthorsPage;
