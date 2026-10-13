import type { ReactNode } from "react";
import { cn } from "@/shared/utils";

interface PageTitleProps {
	children: ReactNode;
	subtitle?: ReactNode;
	className?: string;
}

/** A page's large title, with an optional smaller second line, ruled underneath. */
export const PageTitle = ({
	children,
	subtitle,
	className,
}: PageTitleProps) => (
	<h1
		className={cn(
			"mt-0 mb-10 border-b border-fb-secondary-lightest text-[calc(1.475rem+2.7vw)] leading-[1.2] font-light xl:text-[3.5rem]",
			className
		)}
	>
		{children}
		{subtitle && (
			<>
				<br />
				<small className="inline-block text-[0.666667em] leading-[1.3333] text-fb-secondary">
					{subtitle}
				</small>
			</>
		)}
	</h1>
);

/** A section title in the same ruled style, one size down. */
export const SectionTitle = ({
	children,
	subtitle,
	className,
}: PageTitleProps) => (
	<h2
		className={cn(
			"mt-0 mb-10 text-[calc(1.375rem+1.5vw)] leading-[1.2] font-light xl:text-[2.5rem]",
			className
		)}
	>
		{children}
		{subtitle && (
			<>
				<br />
				<small className="inline-block text-[0.666667em] leading-[1.3333] text-fb-secondary">
					{subtitle}
				</small>
			</>
		)}
	</h2>
);
