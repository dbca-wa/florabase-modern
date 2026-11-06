import { Fragment } from "react";
import { formatCensusName } from "@/shared/utils";
import type { Name } from "@/shared/types";

/** A taxon name set in bold and italics from its census parts. */
export const CensusName = ({ name }: { name: Name }) => (
	<>
		{formatCensusName(name).map((segment, index) => {
			const text = segment.italic ? <i>{segment.text}</i> : segment.text;
			return (
				<Fragment key={index}>
					{segment.bold ? <strong>{text}</strong> : text}
				</Fragment>
			);
		})}
	</>
);
