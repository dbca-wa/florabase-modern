import { Button } from "@/shared/components/ui";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { TiSpanner } from "react-icons/ti";
import { HiShieldCheck } from "react-icons/hi2";
import { FaCamera, FaKey } from "react-icons/fa";
import { FaLeaf } from "react-icons/fa6";
import { PiPlantFill } from "react-icons/pi";
import { LuSquareDashed } from "react-icons/lu";
import { cn } from "@/shared/utils";
import { useNavigate } from "react-router-dom";
import { useMemo } from "react";

// Types
type CardNavButtonKind =
	| "specimen_browsing"
	| "keys"
	| "profile"
	| "photo"
	| "current"
	| "correction"
	| "threatened";

interface FamilyData {
	id: string;
	isActive: boolean;
	name: string;
	subtext: string;
	isThreatened: boolean;
	canCorrect: boolean;
	isCurrent: boolean;
	photoAvailable: boolean;
	profileAvailable: boolean;
	keyAvailable: boolean;
	canBrowse: boolean;
}

interface CardNavButtonProps {
	familyDetails: FamilyData;
	kind: CardNavButtonKind;
}

interface CardBlockProps {
	familyData: FamilyData;
}

// Constants
const CARD_NAV_CONFIG = {
	threatened: {
		icon: LuSquareDashed,
		property: "isThreatened" as const,
		route: "/threatened",
	},
	correction: {
		icon: TiSpanner,
		property: "canCorrect" as const,
		route: "/correction",
	},
	current: {
		icon: HiShieldCheck,
		property: "isCurrent" as const,
		route: "/current",
	},
	photo: {
		icon: FaCamera,
		property: "photoAvailable" as const,
		route: "/photo",
	},
	profile: {
		icon: FaLeaf,
		property: "profileAvailable" as const,
		route: "/profile",
	},
	keys: {
		icon: FaKey,
		property: "keyAvailable" as const,
		route: "/keys",
	},
	specimen_browsing: {
		icon: PiPlantFill,
		property: "canBrowse" as const,
		route: "/browse",
	},
} as const;

// Components
const AlphabetSelector = () => {
	// TODO: Implement alphabet selector functionality
	return <div className="flex" />;
};

const CardNavButton = ({ familyDetails, kind }: CardNavButtonProps) => {
	const navigate = useNavigate();
	const config = CARD_NAV_CONFIG[kind];

	const isActive = familyDetails[config.property];
	const IconComponent = config.icon;

	const handleClick = () => {
		if (isActive) {
			navigate(`${config.route}/${familyDetails.id}`);
		}
	};

	return (
		<Button
			className={cn(
				"size-12 rounded flex justify-center items-center transition-colors",
				isActive
					? "bg-blue-500 hover:bg-blue-600 text-white"
					: "bg-gray-200 text-gray-400 cursor-not-allowed"
			)}
			onClick={handleClick}
			disabled={!isActive}
			aria-label={`${kind} for ${familyDetails.name}`}
		>
			<IconComponent size={20} />
		</Button>
	);
};

const CardBlock = ({ familyData }: CardBlockProps) => {
	const navigate = useNavigate();

	const handleGoToFamily = () => {
		navigate(`/family/${familyData.id}`);
	};

	return (
		<article
			className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
			role="article"
			aria-labelledby={`family-${familyData.id}`}
		>
			<div className="flex gap-4 w-full mb-4">
				<div className="flex-1">
					<h3
						id={`family-${familyData.id}`}
						className="text-xl font-semibold text-gray-900"
					>
						{familyData.name}
					</h3>
					<p className="text-sm text-gray-600 mt-1">
						{familyData.subtext}
					</p>
				</div>

				<Button
					className="size-12 bg-blue-500 hover:bg-blue-600 text-white rounded flex justify-center items-center transition-colors"
					onClick={handleGoToFamily}
					aria-label={`View details for ${familyData.name}`}
				>
					<MdOutlineKeyboardDoubleArrowRight size={28} />
				</Button>
			</div>

			<nav
				className="flex flex-col gap-2"
				aria-label="Family navigation options"
			>
				<div className="flex gap-1.5 justify-center">
					<CardNavButton
						familyDetails={familyData}
						kind="threatened"
					/>
					<CardNavButton
						familyDetails={familyData}
						kind="correction"
					/>
					<CardNavButton familyDetails={familyData} kind="current" />
				</div>
				<div className="flex gap-1.5 justify-center">
					<CardNavButton familyDetails={familyData} kind="profile" />
					<CardNavButton familyDetails={familyData} kind="photo" />
					<CardNavButton familyDetails={familyData} kind="keys" />
					<CardNavButton
						familyDetails={familyData}
						kind="specimen_browsing"
					/>
				</div>
			</nav>
		</article>
	);
};

const AlphabetisedFamilySelector = () => {
	// Memoized sample data - in production this would come from props or API
	const familyDataA = useMemo<FamilyData[]>(
		() => [
			{
				id: "22913",
				isActive: true,
				name: "Acanthaceae Juss.",
				subtext: "Gen.Pl. [Jussieu] 102 (1789)",
				isThreatened: false,
				canCorrect: true,
				isCurrent: false,
				photoAvailable: false,
				profileAvailable: true,
				keyAvailable: false,
				canBrowse: false,
			},
			{
				id: "23431",
				isActive: true,
				name: "Acarosporaceae Zahlbr.",
				subtext: "Nat.Pflanzenfam. [Engler & Prantl] I(1):150 (1906)",
				isThreatened: false,
				canCorrect: true,
				isCurrent: true,
				photoAvailable: false,
				profileAvailable: true,
				keyAvailable: false,
				canBrowse: false,
			},
			{
				id: "24158", // Fixed duplicate ID
				isActive: true,
				name: "Acinetosporaceae Feldmann",
				subtext: "Rev.Algol. 9:250 (1937)",
				isThreatened: false,
				canCorrect: true,
				isCurrent: true,
				photoAvailable: false,
				profileAvailable: true,
				keyAvailable: false,
				canBrowse: false,
			},
		],
		[]
	);

	return (
		<div className="space-y-6">
			<AlphabetSelector />

			<section
				className="space-y-4"
				aria-label="Family listings for selected letter"
			>
				{familyDataA.map((item) => (
					<CardBlock key={item.id} familyData={item} />
				))}
			</section>
		</div>
	);
};

const BrowseWAFlora = () => {
	return (
		<main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
			<header className="space-y-4">
				<h1 className="text-4xl font-semibold text-gray-900 leading-tight">
					Browse the Western Australia Flora
				</h1>
				<p className="text-xl font-light text-gray-700 leading-relaxed max-w-3xl">
					Browse the complete list of WA&apos;s families of plants,
					fungi, algae and protists. Icons to the right indicate
					additional content available, and the navigation element to
					the left of each name will expand the family listing to
					include its component genera. The same functions are then
					available for the genera in order to display all WA species
					for that group.
				</p>
			</header>

			<AlphabetisedFamilySelector />
		</main>
	);
};

export default BrowseWAFlora;
