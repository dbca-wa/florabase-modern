import type { ComponentType, SVGProps } from "react";
import {
	FaAnglesDown,
	FaAnglesRight,
	FaCamera,
	FaCircleExclamation,
	FaKey,
	FaLeaf,
	FaSeedling,
	FaShieldHalved,
	FaStar,
	FaStarHalfStroke,
	FaWrench,
	FaXmark,
} from "react-icons/fa6";
import { SquareCodeIcon, SquareDashedIcon } from "@/shared/components/icons";
import { cn } from "@/shared/utils";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const ICONS = {
	leaf: FaLeaf,
	key: FaKey,
	camera: FaCamera,
	seedling: FaSeedling,
	"star-half": FaStarHalfStroke,
	star: FaStar,
	"star-exclamation": FaCircleExclamation,
	"square-dashed": SquareDashedIcon,
	"shield-check": FaShieldHalved,
	xmark: FaXmark,
	wrench: FaWrench,
	"chevrons-right": FaAnglesRight,
	"chevrons-down": FaAnglesDown,
} satisfies Record<string, IconComponent>;

const CODES = {
	"square-t": "T",
	"square-x": "X",
	"square-1": "1",
	"square-2": "2",
	"square-3": "3",
	"square-4": "4",
	"square-5": "5",
} as const;

export type SearchIconName = keyof typeof ICONS | keyof typeof CODES;

const FIXED_WIDTH = "inline-block h-[1em] w-[1.25em] align-[-0.125em]";
const LARGE = "text-[1.25em] align-[-0.075em]";

/** One of the icons that marks a name in search results, as listed on the icons help page. */
export const SearchIcon = ({ name }: { name: SearchIconName }) => {
	if (name in CODES) {
		return (
			<SquareCodeIcon
				code={CODES[name as keyof typeof CODES]}
				className={cn(FIXED_WIDTH, LARGE)}
			/>
		);
	}
	const Icon = ICONS[name as keyof typeof ICONS];
	return <Icon className={FIXED_WIDTH} aria-hidden />;
};
