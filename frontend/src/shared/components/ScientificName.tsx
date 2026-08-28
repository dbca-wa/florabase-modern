import { formatScientificName } from "@/shared/utils";
import type { Name } from "@/shared/types";

interface ScientificNameProps {
	name: Name;
	className?: string;
}

/** Renders a taxon name with the correct parts italicised, without raw HTML. */
export const ScientificName = ({ name, className }: ScientificNameProps) => (
	<span className={className}>
		{formatScientificName(name).map((segment, index) =>
			segment.italic ? (
				<em key={index}>{segment.text}</em>
			) : (
				<span key={index}>{segment.text}</span>
			)
		)}
	</span>
);
