import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";

const Error404: React.FC = () => {
	const applicationName = "FloraBase";
	const errorReportingUrl = "/help/contact";

	return (
		<main id="main-content" className="col">
			<div className="max-w-4xl mx-auto px-4 py-8">
				{/* Main Error Message */}
				<div className="text-center mb-8">
					<div className="mb-6">
						<i className="fa-solid fa-exclamation-triangle text-6xl text-yellow-500 mb-4"></i>
						<h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
							Page Not Found
						</h1>
						<div className="w-24 h-1 bg-blue-600 mx-auto"></div>
					</div>

					<p className="text-lg font-light text-gray-700 leading-relaxed mb-8">
						You have followed an outdated or incorrect link. The
						menu above should provide you with the pages available
						in {applicationName}.
					</p>
				</div>

				{/* Quick Navigation */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
					<Button
						variant="default"
						className="min-h-[44px] touch-manipulation"
						asChild
					>
						<Link to="/">
							<i className="fa-solid fa-home fa-fw mr-2"></i>
							Home Page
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
					<Button
						variant="outline"
						className="min-h-[44px] touch-manipulation"
						asChild
					>
						<Link to="/browse/family">
							<i className="fa-solid fa-list fa-fw mr-2"></i>
							Browse Flora
						</Link>
					</Button>
				</div>

				{/* Detailed Help Sections */}
				<div className="space-y-8">
					{/* External Link Section */}
					<div className="bg-white border border-gray-200 rounded-lg p-6">
						<h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
							<i className="fa-solid fa-external-link-alt text-blue-600 mr-3"></i>
							You followed a link on another website to{" "}
							{applicationName}
						</h2>
						<p className="text-gray-700 leading-relaxed mb-4">
							The other website has a link that is wrong, please
							let that site know they need to fix their link to{" "}
							{applicationName}.
						</p>
						<div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
							<p className="text-blue-800 text-sm">
								<strong>Tip:</strong> If you came from a search
								engine, the page may have been moved or removed.
								Try using our search function to find what
								you're looking for.
							</p>
						</div>
					</div>

					{/* Internal Link Section */}
					<div className="bg-white border border-gray-200 rounded-lg p-6">
						<h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
							<i className="fa-solid fa-bug text-red-600 mr-3"></i>
							You followed a link in {applicationName}
						</h2>
						<p className="text-gray-700 leading-relaxed mb-4">
							Please{" "}
							<Link
								to={errorReportingUrl}
								className="text-blue-600 hover:text-blue-800 underline font-medium"
							>
								let us know
							</Link>{" "}
							and we will correct the problem as soon as possible.
						</p>
						<div className="bg-red-50 border border-red-200 rounded-lg p-4">
							<p className="text-red-800 text-sm">
								<strong>Help us improve:</strong> When reporting
								this error, please include the URL you were
								trying to visit and the page you came from. This
								helps us fix broken links quickly.
							</p>
						</div>
					</div>
				</div>

				{/* Popular Pages Section */}
				<div className="mt-12">
					<h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
						Popular Pages
					</h3>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<div className="bg-gray-50 rounded-lg p-4">
							<h4 className="font-medium text-gray-900 mb-3">
								Search & Browse
							</h4>
							<ul className="space-y-2">
								<li>
									<Link
										to="/search/advanced"
										className="text-blue-600 hover:text-blue-800 underline text-sm"
									>
										Advanced Search
									</Link>
								</li>
								<li>
									<Link
										to="/browse/family"
										className="text-blue-600 hover:text-blue-800 underline text-sm"
									>
										Browse by Family
									</Link>
								</li>
								<li>
									<Link
										to="/keys"
										className="text-blue-600 hover:text-blue-800 underline text-sm"
									>
										Identification Keys
									</Link>
								</li>
								<li>
									<Link
										to="/statistics"
										className="text-blue-600 hover:text-blue-800 underline text-sm"
									>
										Flora Statistics
									</Link>
								</li>
							</ul>
						</div>
						<div className="bg-gray-50 rounded-lg p-4">
							<h4 className="font-medium text-gray-900 mb-3">
								Information & Help
							</h4>
							<ul className="space-y-2">
								<li>
									<Link
										to="/help"
										className="text-blue-600 hover:text-blue-800 underline text-sm"
									>
										Help & Documentation
									</Link>
								</li>
								<li>
									<Link
										to="/help/glossary"
										className="text-blue-600 hover:text-blue-800 underline text-sm"
									>
										Botanical Glossary
									</Link>
								</li>
								<li>
									<Link
										to="/help/conservation-codes"
										className="text-blue-600 hover:text-blue-800 underline text-sm"
									>
										Conservation Codes
									</Link>
								</li>
								<li>
									<Link
										to="/nuytsia"
										className="text-blue-600 hover:text-blue-800 underline text-sm"
									>
										Nuytsia Journal
									</Link>
								</li>
							</ul>
						</div>
					</div>
				</div>

				{/* Contact Section */}
				<div className="mt-12 text-center">
					<div className="bg-gray-100 rounded-lg p-6">
						<h3 className="text-lg font-semibold text-gray-900 mb-4">
							Still need help?
						</h3>
						<p className="text-gray-700 mb-4">
							If you can't find what you're looking for, our help
							system has detailed information about using
							FloraBase.
						</p>
						<div className="flex flex-col sm:flex-row gap-3 justify-center">
							<Button
								variant="default"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to="/help/contact">
									<i className="fa-solid fa-envelope fa-fw mr-2"></i>
									Contact Us
								</Link>
							</Button>
							<Button
								variant="outline"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to="/help">
									<i className="fa-solid fa-question-circle fa-fw mr-2"></i>
									Browse Help Topics
								</Link>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
};

export default Error404;
