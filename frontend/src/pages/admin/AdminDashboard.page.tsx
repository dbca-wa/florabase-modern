import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";

const AdminDashboardPage = () => {
	// Mock data - in real app this would come from API
	const adminStats = {
		totalUsers: 1247,
		pendingRegistrations: 23,
		renewalsDue: 45,
		recentActivity: 156,
	};

	const recentPosts = [
		{
			id: 1,
			title: "New Species Discoveries in the Pilbara",
			subtitle: "Recent botanical surveys reveal hidden diversity",
			excerpt:
				"A comprehensive survey of the Pilbara region has uncovered several new species of endemic plants, highlighting the importance of continued botanical research in Western Australia.",
			published_date: "15 December 2023",
			updated_date: "16 December 2023",
			has_updated_date: true,
			feature_image: "/images/pilbara-discovery.jpg",
			tags: [
				{ slug: "discoveries", name: "Discoveries" },
				{ slug: "pilbara", name: "Pilbara" },
			],
			has_tags: true,
		},
		{
			id: 2,
			title: "Conservation Status Updates",
			subtitle: "Annual review of threatened species classifications",
			excerpt:
				"The annual review of conservation status has resulted in updates to several species classifications, reflecting current population assessments and threat evaluations.",
			published_date: "10 December 2023",
			updated_date: null,
			has_updated_date: false,
			feature_image: null,
			tags: [
				{ slug: "conservation", name: "Conservation" },
				{ slug: "threatened-species", name: "Threatened Species" },
			],
			has_tags: true,
		},
		{
			id: 3,
			title: "Herbarium Digitization Progress",
			subtitle: "Milestone achievements in specimen digitization",
			excerpt:
				"The Western Australian Herbarium has reached a significant milestone in its digitization project, with over 500,000 specimens now available online.",
			published_date: "5 December 2023",
			updated_date: null,
			has_updated_date: false,
			feature_image: "/images/herbarium-digitization.jpg",
			tags: [
				{ slug: "digitization", name: "Digitization" },
				{ slug: "herbarium", name: "Herbarium" },
			],
			has_tags: true,
		},
	];

	return (
		<div>
			{/* Preamble Section */}
			<div className="container mt-5">
				<div className="row">
					<div className="col">
						<p className="lead">
							Florabase is a dynamic and interactive resource
							brought to you by the{" "}
							<a
								className="link-dark text-decoration-hover"
								href="https://www.dbca.wa.gov.au/science/herbarium"
							>
								Western Australian Herbarium
							</a>{" "}
							that provides information about our State's
							extraordinary botanical diversity.
						</p>
						<p>
							The Western Australian Herbarium acknowledges the
							Traditional Owners of the land and waters from where
							our collections have come, and pays respect to their
							Elders past, present and emerging.
						</p>
					</div>
				</div>

				{/* Admin Stats Row */}
				<div className="row mb-4">
					<div className="col-6 col-md-3">
						<Card className="text-center">
							<CardContent className="p-3">
								<div className="h4 text-primary">
									{adminStats.totalUsers}
								</div>
								<div className="small text-muted">
									Total Users
								</div>
							</CardContent>
						</Card>
					</div>
					<div className="col-6 col-md-3">
						<Card className="text-center">
							<CardContent className="p-3">
								<div className="h4 text-warning">
									{adminStats.pendingRegistrations}
								</div>
								<div className="small text-muted">Pending</div>
							</CardContent>
						</Card>
					</div>
					<div className="col-6 col-md-3">
						<Card className="text-center">
							<CardContent className="p-3">
								<div className="h4 text-danger">
									{adminStats.renewalsDue}
								</div>
								<div className="small text-muted">
									Renewals Due
								</div>
							</CardContent>
						</Card>
					</div>
					<div className="col-6 col-md-3">
						<Card className="text-center">
							<CardContent className="p-3">
								<div className="h4 text-success">
									{adminStats.recentActivity}
								</div>
								<div className="small text-muted">
									Recent Activity
								</div>
							</CardContent>
						</Card>
					</div>
				</div>

				{/* Main Action Buttons */}
				<div className="row">
					<div className="col-12 col-md-4 mb-2">
						<Button
							className="w-100 min-h-[44px] touch-manipulation"
							size="lg"
							onClick={() =>
								(window.location.href = "/search/advanced")
							}
						>
							Search
						</Button>
					</div>
					<div className="col-12 col-md-4 mb-2">
						<Button
							className="w-100 min-h-[44px] touch-manipulation"
							size="lg"
							onClick={() =>
								(window.location.href = "/browse/family")
							}
						>
							Browse
						</Button>
					</div>
					<div className="col-12 col-md-4 mb-2">
						<Button
							className="w-100 min-h-[44px] touch-manipulation"
							size="lg"
							onClick={() => (window.location.href = "/keys/")}
						>
							Keys
						</Button>
					</div>
				</div>

				{/* Admin Quick Actions */}
				<div className="row mt-4">
					<div className="col-12 col-md-3 mb-2">
						<Button
							variant="outline"
							className="w-100 min-h-[44px] touch-manipulation"
							onClick={() =>
								(window.location.href = "/admin/users")
							}
						>
							Manage Users
						</Button>
					</div>
					<div className="col-12 col-md-3 mb-2">
						<Button
							variant="outline"
							className="w-100 min-h-[44px] touch-manipulation"
							onClick={() =>
								(window.location.href =
									"/admin/pending-registration")
							}
						>
							Pending Registrations
						</Button>
					</div>
					<div className="col-12 col-md-3 mb-2">
						<Button
							variant="outline"
							className="w-100 min-h-[44px] touch-manipulation"
							onClick={() =>
								(window.location.href = "/admin/renewals")
							}
						>
							Renewals
						</Button>
					</div>
					<div className="col-12 col-md-3 mb-2">
						<Button
							variant="outline"
							className="w-100 min-h-[44px] touch-manipulation"
							onClick={() =>
								(window.location.href = "/admin/search-users")
							}
						>
							Search Users
						</Button>
					</div>
				</div>
			</div>

			<hr className="my-5" />

			{/* Main Content - In Focus Posts */}
			<main className="col">
				<div className="container">
					<h2 className="mb-4">Flora In Focus</h2>
					{recentPosts.length > 0 ? (
						<div className="row row-cols-1 row-cols-md-2 row-cols-xl-3">
							{recentPosts.map((post) => (
								<div key={post.id} className="col">
									<Card className="post mb-3 h-100">
										{post.feature_image ? (
											<img
												src={post.feature_image}
												className="card-img-top"
												alt="Post feature image"
												onError={(e) => {
													// Fallback for missing image
													e.currentTarget.src =
														"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjI1NiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn5OePC90ZXh0Pjwvc3ZnPg==";
												}}
											/>
										) : (
											<img
												src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjI1NiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn5OePC90ZXh0Pjwvc3ZnPg=="
												className="card-img-top"
												alt="Placeholder feature image"
											/>
										)}

										<CardContent className="flex-grow-1">
											<CardTitle className="h4">
												{post.title}
											</CardTitle>
											{post.subtitle && (
												<h4 className="h5 card-subtitle text-secondary mb-2">
													{post.subtitle}
												</h4>
											)}
											{post.excerpt && (
												<p className="card-text">
													{post.excerpt}
												</p>
											)}
											<a
												href={`/in-focus/${post.id}`}
												className="card-link text-blue-600 underline min-h-[44px] inline-block py-2"
											>
												Read
											</a>
											{post.has_updated_date &&
												post.updated_date && (
													<small>
														<br />
														Updated:{" "}
														<span className="date">
															{post.updated_date}
														</span>
													</small>
												)}
										</CardContent>

										<CardFooter className="d-flex justify-content-between align-items-center flex-wrap gap-2">
											<span className="date text-muted small">
												{post.published_date}
											</span>
											{post.has_tags && (
												<span className="tags">
													{post.tags.map((tag) => (
														<a
															key={tag.slug}
															href={`/in-focus/tag/${tag.slug}`}
															className="badge text-secondary me-1 text-decoration-none"
														>
															#{tag.slug}
														</a>
													))}
												</span>
											)}
										</CardFooter>
									</Card>
								</div>
							))}
						</div>
					) : (
						<p className="text-muted">No posts available.</p>
					)}
				</div>
			</main>
		</div>
	);
};

export default AdminDashboardPage;
