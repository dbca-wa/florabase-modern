import { cn } from "@/shared/utils";

export type FbButtonVariant =
	| "primary"
	| "secondary"
	| "success"
	| "danger"
	| "warning"
	| "light"
	| "outline-primary"
	| "outline-secondary"
	| "link";

export type FbButtonSize = "sm" | "md" | "lg";

const BASE =
	"inline-block cursor-pointer border text-center align-middle font-normal no-underline select-none transition-colors duration-150 hover:no-underline focus-visible:shadow-[0_0_0_0.25rem_rgba(63,132,229,0.5)] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-[0.325]";

const SIZES: Record<FbButtonSize, string> = {
	sm: "rounded-fb-sm px-2 py-1 text-sm leading-[1.5]",
	md: "rounded-fb px-3 py-1.5 text-base leading-6",
	lg: "rounded-fb-lg px-4 py-2 text-xl leading-[1.5]",
};

const VARIANTS: Record<FbButtonVariant, string> = {
	primary:
		"border-fb-primary bg-fb-primary text-white hover:border-[#3670c3] hover:bg-[#3670c3] hover:text-white active:bg-[#3267b7]",
	secondary:
		"border-fb-secondary bg-fb-secondary text-white hover:border-[#575757] hover:bg-[#575757] hover:text-white",
	success:
		"border-fb-success bg-fb-success text-black hover:border-[#58c56f] hover:bg-[#58c56f] hover:text-black",
	danger:
		"border-fb-danger bg-fb-danger text-white hover:border-[#970b29] hover:bg-[#970b29] hover:text-white",
	warning:
		"border-fb-warning bg-fb-warning text-white hover:border-[#ca8c3a] hover:bg-[#ca8c3a] hover:text-white",
	light:
		"border-fb-light bg-fb-light text-black hover:border-[#d3d4d5] hover:bg-[#d3d4d5] hover:text-black",
	"outline-primary":
		"border-fb-primary bg-transparent text-fb-primary hover:bg-fb-primary hover:text-white",
	"outline-secondary":
		"border-fb-secondary bg-transparent text-fb-secondary hover:bg-fb-secondary hover:text-white",
	link: "border-transparent bg-transparent text-fb-primary underline hover:text-fb-primary-hover hover:underline",
};

/** Class names for a button in the site's Bootstrap style, for buttons and links alike. */
export const fbButton = (
	variant: FbButtonVariant = "primary",
	size: FbButtonSize = "md",
	className?: string
) => cn(BASE, SIZES[size], VARIANTS[variant], className);
