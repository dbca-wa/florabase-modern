import type { ComponentType, SVGProps } from "react";
import { Link } from "react-router";
import {
	FaAnglesDown,
	FaAnglesRight,
	FaCamera,
	FaChevronDown,
	FaChevronRight,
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
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { cn } from "@/shared/utils";
import type { Name } from "@/shared/types";
import {
	hierarchyNav,
	listedCode,
	toolbarButtons,
	type HierarchyNav,
	type HierarchyNavOptions,
	type ToolbarButton,
} from "../utils/browse.utils";
import { CensusName } from "./CensusName";

/** Fixed-width icon sizing, as Font Awesome's fa-fw. */
const FW = "inline-block h-[1em] w-[1.25em] align-[-0.125em]";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const NAV_ICONS: Record<HierarchyNav["icon"], Icon> = {
	"chevrons-right": FaAnglesRight,
	"chevrons-down": FaAnglesDown,
	"chevron-right": FaChevronRight,
	"chevron-down": FaChevronDown,
};

const RowNav = ({ nav }: { nav: HierarchyNav }) => {
	const Icon = NAV_ICONS[nav.icon];
	const icon = <Icon className={FW} aria-hidden />;
	if (nav.link) {
		return (
			<Link className={fbButton("primary")} to={nav.link} title={nav.title}>
				{icon}
			</Link>
		);
	}
	return (
		<button
			type="button"
			className={cn(
				fbButton(nav.variant),
				"disabled:pointer-events-auto disabled:cursor-help"
			)}
			title={nav.title}
			disabled
		>
			{icon}
		</button>
	);
};

const statusIcon = (name: Name) => {
	const code = listedCode(name);
	if (code) return <SquareCodeIcon code={code} className={FW} />;
	switch (name.naturalised_status) {
		case "A":
			return <FaStar className={FW} aria-hidden />;
		case "M":
			return <FaStarHalfStroke className={FW} aria-hidden />;
		case "U":
			return <FaCircleExclamation className={FW} aria-hidden />;
		default:
			return <SquareDashedIcon className={FW} />;
	}
};

const buttonIcon = (button: ToolbarButton, name: Name) => {
	switch (button.key) {
		case "status":
			return statusIcon(name);
		case "fixname":
			return <FaWrench className={FW} aria-hidden />;
		case "current":
			return name.is_current ? (
				<FaShieldHalved className={FW} aria-hidden />
			) : (
				<FaXmark className={FW} aria-hidden />
			);
		case "photo":
			return <FaCamera className={FW} aria-hidden />;
		case "profile":
			return <FaLeaf className={FW} aria-hidden />;
		case "key":
			return <FaKey className={FW} aria-hidden />;
		default:
			return <FaSeedling className={FW} aria-hidden />;
	}
};

const GROUP_BUTTON =
	"block flex-auto rounded-none border-0 px-[0.8125rem] py-[0.4375rem] leading-6 no-underline transition-colors duration-150 focus-visible:z-[1] focus-visible:shadow-[0_0_0_0.25rem_rgba(63,132,229,0.5)] focus-visible:outline-none";

const Toolbar = ({ name }: { name: Name }) => (
	<div
		className="flex flex-row-reverse flex-wrap"
		role="toolbar"
		aria-label={`Florabase search result toolbar for ${name.full_name}`}
	>
		<div
			className="relative inline-flex flex-wrap rounded-fb border border-[#c2c2c2] align-middle"
			role="group"
		>
			{toolbarButtons(name).map((button) =>
				button.link ? (
					<Link
						key={button.key}
						to={button.link}
						title={button.title}
						className={cn(
							GROUP_BUTTON,
							"bg-fb-primary text-white hover:bg-[#3670c3] hover:text-white"
						)}
					>
						{buttonIcon(button, name)}
					</Link>
				) : (
					<button
						key={button.key}
						type="button"
						title={button.title}
						disabled
						className={cn(
							GROUP_BUTTON,
							"cursor-help bg-transparent text-fb-secondary opacity-[0.325]"
						)}
					>
						{buttonIcon(button, name)}
					</button>
				)
			)}
		</div>
	</div>
);

interface NameResultTableProps {
	names: Name[];
	/** How the expand control behaves for each row. */
	navOptions?: (name: Name) => HierarchyNavOptions;
}

/** The table of names used by browse and search results. */
export const NameResultTable = ({
	names,
	navOptions,
}: NameResultTableProps) => (
	<table className="mb-4 w-full border-collapse align-top text-fb-dark">
		<tbody>
			{names.map((name) => (
				<tr
					key={name.id}
					className={cn(
						"border-t border-[#c2c2c2] last:border-b [&>td]:p-1",
						name.is_current
							? name.rank_id <= 180
								? "[&>td]:bg-[#e0e0e0]"
								: "[&>td]:bg-white"
							: "[&>td]:bg-[#f7f7f7] [&>td]:text-[#999999]"
					)}
				>
					<td>
						<RowNav nav={hierarchyNav(name, navOptions?.(name))} />
					</td>
					<td>
						<CensusName name={name} />
						<br />
						{name.vernacular_name && (
							<span className="common">{name.vernacular_name} </span>
						)}
						{name.reference && (
							<small className="break-words [word-break:break-word]">
								{name.reference}
							</small>
						)}
					</td>
					<td>
						<Toolbar name={name} />
					</td>
				</tr>
			))}
		</tbody>
	</table>
);
