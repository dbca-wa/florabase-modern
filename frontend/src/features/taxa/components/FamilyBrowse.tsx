import { Link } from "react-router";
import { FaAnglesRight } from "react-icons/fa6";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { Name } from "@/shared/types";
import {
	useFamilies,
	useFamilyLetters,
	useNameChildren,
} from "../hooks/useNames";
import {
	buildLetterNav,
	type HierarchyNavOptions,
} from "../utils/browse.utils";
import { NameResultTable } from "./NameResultTable";
import { RareStatusNote } from "./RareStatusNote";
import { ResultPageNav } from "@/shared/components/navigation/ResultPageNav";

const Lead = () => (
	<p className="lead mb-12">
		Browse the complete list of WA’s families of plants, fungi, algae and
		protists. Icons to the right indicate additional content available, and the{" "}
		<FaAnglesRight
			className="inline-block h-[1em] w-auto align-[-0.125em]"
			aria-hidden
		/>
		<span className="sr-only">navigation element</span> to the left of each name
		will expand the family listing to include its component genera. The same
		functions are then available for the genera in order to display all WA
		species for that group.
	</p>
);

interface ResultProps {
	letters: string[];
	current: string | null;
	entries: Name[] | undefined;
	navOptions: (name: Name) => HierarchyNavOptions;
	loading: boolean;
}

const Result = ({
	letters,
	current,
	entries,
	navOptions,
	loading,
}: ResultProps) => {
	const nav = buildLetterNav(letters, current);
	const hasEntries = !!entries && entries.length > 0;
	return (
		<>
			{!loading && !hasEntries && (
				<WarningAlert>
					<p>
						Nothing was found for the supplied letter. Please try one of the
						supported values.
					</p>
				</WarningAlert>
			)}
			<Lead />
			{letters.length > 0 && <ResultPageNav nav={nav} />}
			{hasEntries && (
				<>
					<NameResultTable names={entries} navOptions={navOptions} />
					<ResultPageNav nav={nav} label="Result navigation, end of results" />
					<p className="mt-12">
						<Link
							className={fbButton("outline-secondary")}
							to="/help/searchicons"
						>
							What are these icons?
						</Link>
					</p>
				</>
			)}
			<RareStatusNote />
		</>
	);
};

/** Families whose name begins with a letter, each expandable to its genera. */
export const FamiliesByLetter = ({ letter }: { letter: string }) => {
	const { data: letters = [] } = useFamilyLetters();
	const { data: families, isPending } = useFamilies(letter);
	const known = letters.some((l) => l.toLowerCase() === letter.toLowerCase());
	return (
		<Result
			letters={letters}
			current={known ? letter : null}
			entries={families}
			navOptions={() => ({ familyTop: true, genusTop: true })}
			loading={isPending}
		/>
	);
};

/** One family followed by its genera, each expandable to its species. */
export const FamilyGenera = ({ id }: { id: string }) => {
	const { data: letters = [] } = useFamilyLetters();
	const { data, isPending } = useNameChildren(id);
	const entries = data ? [data.name, ...data.children] : undefined;
	const family = data?.name.family ?? data?.name.name1 ?? "";
	return (
		<Result
			letters={letters}
			current={family ? family.charAt(0) : null}
			entries={entries}
			navOptions={() => ({ familyTop: false, genusTop: true })}
			loading={isPending}
		/>
	);
};
