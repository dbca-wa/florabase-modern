import { Link } from "react-router";
import { useInFocusPosts } from "@/features/flora";
import { Card, CardContent, CardTitle } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { AdminSidebar } from "./components/AdminSidebar";

const AdminDashboardPage = () => {
	const { data, isLoading } = useInFocusPosts();
	const posts = data?.results ?? [];

	return (
		<div className="container mx-auto px-4 py-6">
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
				<main className="lg:col-span-3 space-y-8">
					<div>
						<p className="text-lg font-light leading-relaxed">
							Florabase is a dynamic and interactive resource from the
							Western Australian Herbarium that provides information about
							the State's extraordinary botanical diversity.
						</p>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
						<Button asChild size="lg" className="min-h-[44px]">
							<Link to="/search/advanced">Search</Link>
						</Button>
						<Button asChild size="lg" className="min-h-[44px]">
							<Link to="/browse/family">Browse</Link>
						</Button>
						<Button asChild size="lg" className="min-h-[44px]">
							<Link to="/keys">Keys</Link>
						</Button>
					</div>

					<section>
						<h2 className="text-xl font-bold mb-4">Flora In Focus</h2>
						{isLoading && <p className="text-gray-500">Loading posts...</p>}
						{!isLoading && posts.length === 0 && (
							<p className="text-gray-500">No posts available.</p>
						)}
						<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
							{posts.map((post) => (
								<Card key={post.id} className="h-full">
									<CardContent className="p-4">
										<CardTitle className="text-lg mb-1">
											{post.title}
										</CardTitle>
										{post.subtitle && (
											<p className="text-gray-600 mb-2">
												{post.subtitle}
											</p>
										)}
										<p className="text-sm text-gray-700 mb-3">
											{post.excerpt}
										</p>
										<Link
											to={`/in-focus/${post.id}`}
											className="text-blue-600 underline"
										>
											Read
										</Link>
									</CardContent>
								</Card>
							))}
						</div>
					</section>
				</main>

				<div className="lg:col-span-1">
					<AdminSidebar current="dashboard" />
				</div>
			</div>
		</div>
	);
};

export default AdminDashboardPage;
