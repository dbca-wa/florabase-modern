import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";

const NuytsiaContactPage = () => {
	const journalCoverImage = "/images/nuytsia-cover.jpg";

	const editorialCommittee = [
		{
			id: 1142,
			name: "Kelly Shepherd",
			role: "Managing Editor",
		},
		{
			id: 641,
			name: "John Huisman",
			role: "Copy Editor",
		},
		{
			id: 184,
			name: "Benjamin Anderson",
			role: "Editorial Committee Member",
		},
		{
			id: 860,
			name: "Terry Macfarlane",
			role: "Editorial Committee Member",
		},
		{
			id: 1041,
			name: "Juliet Wege",
			role: "Editorial Committee Member",
		},
	];

	return (
		<div className="container mt-5">
			<div className="row">
				{/* Main Content */}
				<main className="col-lg-8 order-1 order-lg-2">
					{/* Page Title */}
					<h2 className="display-6 mb-4">
						Contact <em>Nuytsia</em>
					</h2>

					{/* Enquiries and Submissions */}
					<section className="mb-5">
						<h2 className="h3 mb-3">
							Enquiries and electronic submissions
						</h2>

						<p className="mb-3">
							Contributions and enquiries should be addressed to:
						</p>

						<div className="mb-4">
							<p className="mb-2">
								<strong>Email:</strong>{" "}
								<a
									href="mailto:nuytsia@dbca.wa.gov.au"
									className="text-blue-600 underline"
								>
									nuytsia@dbca.wa.gov.au
								</a>
							</p>
							<p className="mb-0">
								<strong>Telephone:</strong> +61 8 9219 8000
							</p>
						</div>
					</section>

					{/* Editorial Committee */}
					<section className="mb-5">
						<h2 id="committee" className="h3 mb-3">
							Nuytsia Editorial Committee
						</h2>

						<div className="row row-cols-1 row-cols-md-2 g-3">
							{editorialCommittee.map((member) => (
								<div key={member.id} className="col">
									<Card className="h-100">
										<CardContent className="p-4">
											<h5 className="card-title mb-2">
												<a
													href={`/staff/${
														member.id
													}/${member.name
														.toLowerCase()
														.replace(" ", "-")}`}
													className="text-blue-600 underline"
												>
													{member.name}
												</a>
											</h5>
											<p className="card-text text-muted mb-0">
												{member.role}
											</p>
										</CardContent>
									</Card>
								</div>
							))}
						</div>

						{/* Alternative list view for smaller screens */}
						<div className="d-md-none mt-4">
							<ul className="list-group">
								{editorialCommittee.map((member) => (
									<li
										key={member.id}
										className="list-group-item d-flex justify-content-between align-items-start min-h-[44px] py-3"
									>
										<div>
											<a
												href={`/staff/${
													member.id
												}/${member.name
													.toLowerCase()
													.replace(" ", "-")}`}
												className="text-blue-600 underline fw-medium"
											>
												{member.name}
											</a>
											<div className="text-muted small">
												{member.role}
											</div>
										</div>
									</li>
								))}
							</ul>
						</div>
					</section>

					{/* Contact Information Card */}
					<section className="mb-5">
						<Card className="bg-light">
							<CardHeader>
								<CardTitle>Quick Contact</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="row row-cols-1 row-cols-sm-2 g-3">
									<div className="col">
										<div className="d-flex align-items-center gap-3 min-h-[44px]">
											<i className="fa-solid fa-envelope fa-lg text-primary"></i>
											<div>
												<div className="fw-medium">
													Email
												</div>
												<a
													href="mailto:nuytsia@dbca.wa.gov.au"
													className="text-blue-600 underline small"
												>
													nuytsia@dbca.wa.gov.au
												</a>
											</div>
										</div>
									</div>
									<div className="col">
										<div className="d-flex align-items-center gap-3 min-h-[44px]">
											<i className="fa-solid fa-phone fa-lg text-primary"></i>
											<div>
												<div className="fw-medium">
													Phone
												</div>
												<div className="small text-muted">
													+61 8 9219 8000
												</div>
											</div>
										</div>
									</div>
								</div>

								<hr className="my-3" />

								<div className="text-center">
									<p className="mb-3 small text-muted">
										For manuscript submissions, please use
										the email address above and include all
										required documents.
									</p>
									<div className="d-flex flex-wrap justify-content-center gap-2">
										<a
											href="/nuytsia/authors"
											className="btn btn-outline-primary btn-sm min-h-[44px] touch-manipulation"
										>
											Author Guidelines
										</a>
										<a
											href="/nuytsia/documents/submission-form.docx"
											className="btn btn-outline-secondary btn-sm min-h-[44px] touch-manipulation"
										>
											Submission Form
										</a>
									</div>
								</div>
							</CardContent>
						</Card>
					</section>
				</main>

				{/* Sidebar */}
				<div className="col-lg-4 order-2 order-lg-1">
					<NuytsiaSidebar
						journalCoverImage={journalCoverImage}
						currentPage="nuytsia-contact"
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

export default NuytsiaContactPage;
