import { cn, mediaUrl } from "@/shared/utils";
import type { ProfilePhoto } from "@/shared/types";

interface PhotoFiguresProps {
	photos: ProfilePhoto[];
	fullName: string;
}

/** The photographs beside a profile's map, stacked and scaled to the column. */
export const PhotoFigures = ({ photos, fullName }: PhotoFiguresProps) => (
	<>
		{photos.map((photo, index) => (
			<figure
				key={photo.id}
				className={cn(
					"mt-4 mb-0 inline-block align-top",
					index === 0 && "lg:mt-0"
				)}
			>
				<img
					src={mediaUrl(photo.url)}
					className="mb-0 inline h-auto max-w-full leading-none"
					title={`Photograph of ${fullName}`}
					alt={`Photograph of ${fullName}`}
				/>
			</figure>
		))}
	</>
);
