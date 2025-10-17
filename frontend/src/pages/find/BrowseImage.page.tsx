import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";

interface ImageEntry {
	src: string;
	fullName: string;
	longImageType: string;
	imageWidth: number;
	imageHeight: number;
	caption?: string;
	photographer?: string;
	location?: string;
	date?: string;
}

interface BrowseImageData {
	has_entries: boolean;
	entries: ImageEntry[];
	nameHtml: string;
	longImageType: string;
}

const BrowseImage: React.FC = () => {
	const { id } = useParams<{ id: string }>();
	const [selectedImageIndex, setSelectedImageIndex] = useState(0);
	const [isFullscreen, setIsFullscreen] = useState(false);

	// Mock data - in real implementation, this would come from API
	const imageData: BrowseImageData = {
		has_entries: true,
		nameHtml: "<em>Acacia acuminata</em> Benth.",
		longImageType: "photograph",
		entries: [
			{
				src: "/images/species/acacia-acuminata-1.jpg",
				fullName: "Acacia acuminata Benth.",
				longImageType: "photograph",
				imageWidth: 800,
				imageHeight: 600,
				caption: "Habit showing characteristic weeping branches",
				photographer: "Western Australian Herbarium",
				location: "Kalamunda National Park, WA",
				date: "2023-09-15",
			},
			{
				src: "/images/species/acacia-acuminata-2.jpg",
				fullName: "Acacia acuminata Benth.",
				longImageType: "photograph",
				imageWidth: 800,
				imageHeight: 600,
				caption: "Close-up of phyllodes and flower heads",
				photographer: "Western Australian Herbarium",
				location: "Kings Park, Perth, WA",
				date: "2023-08-22",
			},
			{
				src: "/images/species/acacia-acuminata-3.jpg",
				fullName: "Acacia acuminata Benth.",
				longImageType: "photograph",
				imageWidth: 800,
				imageHeight: 600,
				caption: "Bark detail showing smooth grey surface",
				photographer: "Western Australian Herbarium",
				location: "Mundaring, WA",
				date: "2023-07-10",
			},
		],
	};

	const currentImage = imageData.entries[selectedImageIndex];

	const handlePrevious = () => {
		setSelectedImageIndex((prev) =>
			prev === 0 ? imageData.entries.length - 1 : prev - 1
		);
	};

	const handleNext = () => {
		setSelectedImageIndex((prev) =>
			prev === imageData.entries.length - 1 ? 0 : prev + 1
		);
	};

	const handleKeyDown = (event: React.KeyboardEvent) => {
		if (event.key === "ArrowLeft") {
			handlePrevious();
		} else if (event.key === "ArrowRight") {
			handleNext();
		} else if (event.key === "Escape") {
			setIsFullscreen(false);
		}
	};

	return (
		<main id="main-content" className="col">
			<div className="max-w-6xl mx-auto px-4 py-6">
				{imageData.has_entries && imageData.entries.length > 0 ? (
					<>
						{/* Image Gallery Header */}
						<div className="mb-6">
							<h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
								<span
									dangerouslySetInnerHTML={{
										__html: imageData.nameHtml,
									}}
								/>
							</h1>
							<p className="text-gray-600">
								{imageData.longImageType
									.charAt(0)
									.toUpperCase() +
									imageData.longImageType.slice(1)}
								s ({imageData.entries.length} image
								{imageData.entries.length !== 1 ? "s" : ""})
							</p>
						</div>

						{/* Main Image Display */}
						<div className="mb-6">
							<div className="relative bg-gray-100 rounded-lg overflow-hidden">
								<img
									src={currentImage.src}
									alt={`${currentImage.longImageType} of ${currentImage.fullName}`}
									className="w-full h-auto max-h-[70vh] object-contain cursor-pointer"
									onClick={() => setIsFullscreen(true)}
									onKeyDown={handleKeyDown}
									tabIndex={0}
								/>

								{/* Navigation Arrows */}
								{imageData.entries.length > 1 && (
									<>
										<Button
											variant="outline"
											size="sm"
											className="absolute left-4 top-1/2 transform -translate-y-1/2 min-h-[44px] min-w-[44px] bg-white/90 hover:bg-white touch-manipulation"
											onClick={handlePrevious}
											aria-label="Previous image"
										>
											<i className="fa-solid fa-chevron-left"></i>
										</Button>
										<Button
											variant="outline"
											size="sm"
											className="absolute right-4 top-1/2 transform -translate-y-1/2 min-h-[44px] min-w-[44px] bg-white/90 hover:bg-white touch-manipulation"
											onClick={handleNext}
											aria-label="Next image"
										>
											<i className="fa-solid fa-chevron-right"></i>
										</Button>
									</>
								)}

								{/* Fullscreen Button */}
								<Button
									variant="outline"
									size="sm"
									className="absolute top-4 right-4 min-h-[44px] min-w-[44px] bg-white/90 hover:bg-white touch-manipulation"
									onClick={() => setIsFullscreen(true)}
									aria-label="View fullscreen"
								>
									<i className="fa-solid fa-expand"></i>
								</Button>

								{/* Image Counter */}
								{imageData.entries.length > 1 && (
									<div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
										{selectedImageIndex + 1} of{" "}
										{imageData.entries.length}
									</div>
								)}
							</div>

							{/* Image Metadata */}
							{currentImage && (
								<div className="mt-4 bg-gray-50 rounded-lg p-4">
									{currentImage.caption && (
										<p className="text-gray-800 font-medium mb-2">
											{currentImage.caption}
										</p>
									)}
									<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-gray-600">
										{currentImage.photographer && (
											<div>
												<strong>Photographer:</strong>{" "}
												{currentImage.photographer}
											</div>
										)}
										{currentImage.location && (
											<div>
												<strong>Location:</strong>{" "}
												{currentImage.location}
											</div>
										)}
										{currentImage.date && (
											<div>
												<strong>Date:</strong>{" "}
												{new Date(
													currentImage.date
												).toLocaleDateString()}
											</div>
										)}
									</div>
								</div>
							)}
						</div>

						{/* Thumbnail Gallery */}
						{imageData.entries.length > 1 && (
							<div className="mb-6">
								<h3 className="text-lg font-medium text-gray-900 mb-3">
									All Images
								</h3>
								<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
									{imageData.entries.map((image, index) => (
										<button
											key={index}
											className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all touch-manipulation ${
												index === selectedImageIndex
													? "border-blue-500 ring-2 ring-blue-200"
													: "border-gray-200 hover:border-gray-300"
											}`}
											onClick={() =>
												setSelectedImageIndex(index)
											}
											aria-label={`View image ${
												index + 1
											}: ${
												image.caption ||
												image.longImageType
											}`}
										>
											<img
												src={image.src}
												alt={`Thumbnail ${index + 1}`}
												className="w-full h-full object-cover"
											/>
											{index === selectedImageIndex && (
												<div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
													<i className="fa-solid fa-check text-blue-600 text-xl"></i>
												</div>
											)}
										</button>
									))}
								</div>
							</div>
						)}

						{/* Action Buttons */}
						<div className="flex flex-col sm:flex-row gap-3 justify-center">
							<Button
								variant="default"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to={`/browse/profile/${id}`}>
									<i className="fa-solid fa-leaf fa-fw mr-2"></i>
									View Species Profile
								</Link>
							</Button>
							<Button
								variant="outline"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to="/search/advanced">
									<i className="fa-solid fa-search fa-fw mr-2"></i>
									Search Again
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
					</>
				) : (
					/* No Images Available */
					<div className="text-center py-12">
						<div className="mb-6">
							<i className="fa-solid fa-image text-6xl text-gray-400 mb-4"></i>
							<h1 className="text-2xl font-semibold text-gray-900 mb-2">
								No Images Available
							</h1>
						</div>
						<p className="text-lg text-gray-600 mb-8">
							A {imageData.longImageType} of{" "}
							<span
								dangerouslySetInnerHTML={{
									__html: imageData.nameHtml,
								}}
							/>{" "}
							is currently unavailable.
						</p>
						<div className="flex flex-col sm:flex-row gap-3 justify-center">
							<Button
								variant="default"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to={`/browse/profile/${id}`}>
									<i className="fa-solid fa-leaf fa-fw mr-2"></i>
									View Species Profile
								</Link>
							</Button>
							<Button
								variant="outline"
								className="min-h-[44px] touch-manipulation"
								asChild
							>
								<Link to="/search/advanced">
									<i className="fa-solid fa-search fa-fw mr-2"></i>
									Search Again
								</Link>
							</Button>
						</div>
					</div>
				)}

				{/* Fullscreen Modal */}
				{isFullscreen && currentImage && (
					<div
						className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
						onClick={() => setIsFullscreen(false)}
						onKeyDown={handleKeyDown}
						tabIndex={0}
					>
						<div className="relative max-w-full max-h-full">
							<img
								src={currentImage.src}
								alt={`${currentImage.longImageType} of ${currentImage.fullName}`}
								className="max-w-full max-h-full object-contain"
								onClick={(e) => e.stopPropagation()}
							/>
							<Button
								variant="outline"
								size="sm"
								className="absolute top-4 right-4 min-h-[44px] min-w-[44px] bg-white/90 hover:bg-white touch-manipulation"
								onClick={() => setIsFullscreen(false)}
								aria-label="Close fullscreen"
							>
								<i className="fa-solid fa-times"></i>
							</Button>
							{imageData.entries.length > 1 && (
								<>
									<Button
										variant="outline"
										size="sm"
										className="absolute left-4 top-1/2 transform -translate-y-1/2 min-h-[44px] min-w-[44px] bg-white/90 hover:bg-white touch-manipulation"
										onClick={(e) => {
											e.stopPropagation();
											handlePrevious();
										}}
										aria-label="Previous image"
									>
										<i className="fa-solid fa-chevron-left"></i>
									</Button>
									<Button
										variant="outline"
										size="sm"
										className="absolute right-4 top-1/2 transform -translate-y-1/2 min-h-[44px] min-w-[44px] bg-white/90 hover:bg-white touch-manipulation"
										onClick={(e) => {
											e.stopPropagation();
											handleNext();
										}}
										aria-label="Next image"
									>
										<i className="fa-solid fa-chevron-right"></i>
									</Button>
								</>
							)}
						</div>
					</div>
				)}

				{/* Last Search Note */}
				<div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
					<p className="text-sm text-blue-800">
						<strong>Tip:</strong> Use the browser's back button to
						return to your previous search results, or start a new
						search from the search page.
					</p>
				</div>
			</div>
		</main>
	);
};

export default BrowseImage;
