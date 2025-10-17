import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";

const Error403: React.FC = () => {
	const errorReportingUrl = "/help/contact";

	return (
		<main id="main-content" className="col">
			<div className="max-w-4xl mx-auto px-4 py-8">
				{/* Main Error Message */}
				<div className="text-center mb-8">
					<div className="mb-6">
						<i className="fa-solid fa-lock text-6xl text-red-500 mb-4"></i>
						<h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
							Access Denied
						</h1>
						<div className="w-24 h-1 bg-red-600 mx-auto"></div>
					</div>

					<p className="text-lg font-light text-gray-700 leading-relaxed mb-8">
						Oops! There is nothing available to you at this URL.
					</p>
				</div>

				{/* Access Information */}
				<div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
					<div className="flex items-start gap-4">
						<i className="fa-solid fa-info-circle text-red-600 text-xl mt-1 flex-shrink-0"></i>
						<div>
							<h2 className="text-lg font-semibold text-red-900 mb-2">
								Why am I seeing this page?
							</h2>
							<ul className="text-red-800 space-y-2 text-sm">
								<li>
									• You may not have permission to access this
									resource
								</li>
								<li>
									• You might need to log in to view this
									content
								</li>
								<li>
									• The page may be restricted to certain user
									types
								</li>
								<li>
									• The content may have been moved or is no
									longer available
								</li>
							</ul>
						</div>
					</div>
				</div>

				{/* Quick Actions */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
					<Button
						variant="default"
						className="min-h-[44px] touch-manipulation"
						asChild
					>
						<Link to="/">
							<i className="fa-solid fa-home fa-fw mr-2"></i>
							Return Home
						</Link>
					</Button>
					<Button
						variant="outline"
						className="min-h-[44px] touch-manipulation"
						asChild
					>
						<Link to="/auth/login">
							<i className="fa-solid fa-sign-in-alt fa-fw mr-2"></i>
							Sign In
						</Link>
					</Button>
					<Button
						variant="outline"
						className="min-h-[44px] touch-manipulation"
						asChild
					>
						<Link to="/search/advanced">
							<i className="fa-solid fa-search fa-fw mr-2"></i>
							Search Flora
						</Link>
					</Button>
				</div>

				{/* Available Content */}
				<div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
					<h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
						<i className="fa-solid fa-compass text-blue-600 mr-3"></i>
						Available Content
					</h2>
					<p className="text-gray-700 leading-relaxed mb-6">
						There are many pages available from our menu, above,
						please try one of those.
					</p>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{/* Public Content */}
						<div>
							<h3 className="font-medium text-gray-900 mb-3 flex items-center">
								<i className="fa-solid fa-globe text-green-600 mr-2"></i>
								Public Access
							</h3>
							<ul className="space-y-2">
								<li>
									<Link
										to="/search/advanced"
										className="text-blue-600 hover:text-blue-800 underline text-sm flex items-center"
									>
										<i className="fa-solid fa-search fa-fw mr-2 text-xs"></i>
										Advanced Flora Search
									</Link>
								</li>
								<li>
									<Link
										to="/browse/family"
										className="text-blue-600 hover:text-blue-800 underline text-sm flex items-center"
									>
										<i className="fa-solid fa-list fa-fw mr-2 text-xs"></i>
										Browse by Family
									</Link>
								</li>
								<li>
									<Link
										to="/keys"
										className="text-blue-600 hover:text-blue-800 underline text-sm flex items-center"
									>
										<i className="fa-solid fa-key fa-fw mr-2 text-xs"></i>
										Identification Keys
									</Link>
								</li>
								<li>
									<Link
										to="/help"
										className="text-blue-600 hover:text-blue-800 underline text-sm flex items-center"
									>
										<i className="fa-solid fa-question-circle fa-fw mr-2 text-xs"></i>
										Help & Documentation
									</Link>
								</li>
								<li>
									<Link
										to="/nuytsia"
										className="text-blue-600 hover:text-blue-800 underline text-sm flex items-center"
									>
										<i className="fa-solid fa-book fa-fw mr-2 text-xs"></i>
										Nuytsia Journal
									</Link>
								</li>
							</ul>
						</div>

						{/* Restricted Content */}
						<div>
							<h3 className="font-medium text-gray-900 mb-3 flex items-center">
								<i className="fa-solid fa-lock text-orange-600 mr-2"></i>
								Requires Login
							</h3>
							<ul className="space-y-2">
								<li className="text-gray-600 text-sm flex items-center">
									<i className="fa-solid fa-seedling fa-fw mr-2 text-xs"></i>
									Herbarium Specimen Search
								</li>
								<li className="text-gray-600 text-sm flex items-center">
									<i className="fa-solid fa-user fa-fw mr-2 text-xs"></i>
									Account Management
								</li>
								<li className="text-gray-600 text-sm flex items-center">
									<i className="fa-solid fa-cog fa-fw mr-2 text-xs"></i>
									Personal Preferences
								</li>
								<li className="text-gray-600 text-sm flex items-center">
									<i className="fa-solid fa-shield-alt fa-fw mr-2 text-xs"></i>
									Administrative Functions
								</li>
							</ul>
							<div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded">
								<p className="text-blue-800 text-xs">
									<strong>Need access?</strong> Contact the
									FloraBase administrators if you believe you
									should have access to restricted content.
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Error Reporting */}
				<div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
					<h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
						<i className="fa-solid fa-bug text-purple-600 mr-3"></i>
						Think this is an error?
					</h2>
					<p className="text-gray-700 leading-relaxed mb-4">
						If you are sure this is an error, please{" "}
						<Link
							to={errorReportingUrl}
							className="text-blue-600 hover:text-blue-800 underline font-medium"
						>
							let us know
						</Link>{" "}
						and we will correct the problem as soon as possible.
					</p>
					<div className="bg-purple-50 border border-purple-200 rounded p-4">
						<p className="text-purple-800 text-sm">
							<strong>When reporting:</strong> Please include the
							URL you were trying to access, your account
							information (if applicable), and what you were
							trying to do. This helps us resolve access issues
							quickly.
						</p>
					</div>
				</div>

				{/* Account Actions */}
				<div className="text-center">
					<div className="bg-gray-100 rounded-lg p-6">
						<h3 className="text-lg font-semibold text-gray-900 mb-4">
							Account Options
						</h3>
						<p className="text-gray-700 mb-6">
							If you have an account or need to create one, use
							the options below.
						</p>
						<div className="flex flex-col sm:flex-row gap-3 justify-center">
							<Button
								variant="default"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to="/auth/login">
									<i className="fa-solid fa-sign-in-alt fa-fw mr-2"></i>
									Sign In
								</Link>
							</Button>
							<Button
								variant="outline"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to="/auth/sign-up">
									<i className="fa-solid fa-user-plus fa-fw mr-2"></i>
									Create Account
								</Link>
							</Button>
							<Button
								variant="outline"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to="/help/contact">
									<i className="fa-solid fa-envelope fa-fw mr-2"></i>
									Contact Support
								</Link>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
};

export default Error403;
