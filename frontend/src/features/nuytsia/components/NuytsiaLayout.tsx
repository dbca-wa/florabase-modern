import type { ReactNode } from "react";
import { Link } from "react-router";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { cn } from "@/shared/utils";
import { NuytsiaSidebar, type NuytsiaSidebarPage } from "./NuytsiaSidebar";
/** The journal's frame: its title, the page content and the navigation sidebar on the left. */
export const NuytsiaLayout = ({
	page,
	children,
}: {
	page: NuytsiaSidebarPage;
	children: ReactNode;
}) => (
	<PageLayout
		preamble={
			<Preamble>
				<PageTitle subtitle="The journal of the Western Australian Herbarium">
					<em>Nuytsia</em>
				</PageTitle>
			</Preamble>
		}
		mainClassName="lg:order-2 lg:w-8/12 lg:flex-none"
		sidebar={
			<div className="w-full px-3 lg:order-1 lg:w-4/12">
				<NuytsiaSidebar page={page} />
			</div>
		}
	>
		{children}
	</PageLayout>
);
/** The page heading inside the journal frame. */
export const NuytsiaHeading = ({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) => (
	<h2
		className={cn(
			"mt-0 mb-10 text-[calc(1.375rem+1.5vw)] leading-[1.2] font-light xl:text-[2.5rem]",
			className
		)}
	>
		{children}
	</h2>
);
/** A second-level heading inside the page content. */
export const SectionHeading = ({
	children,
	className,
	id,
}: {
	children: ReactNode;
	className?: string;
	id?: string;
}) => (
	<h2
		id={id}
		className={cn(
			"mt-8 mb-6 font-heading text-[calc(1.325rem+0.9vw)] leading-[1.2] font-medium xl:text-[2rem]",
			className
		)}
	>
		{children}
	</h2>
);
export interface Crumb {
	label: ReactNode;
	to?: string;
}
/** The trail of links from the journal down to the current page. */
export const NuytsiaBreadcrumb = ({ crumbs }: { crumbs: Crumb[] }) => (
	<nav aria-label="Breadcrumb">
		<ol className="mb-8 flex list-none flex-wrap bg-fb-breadcrumb p-4">
			{crumbs.map((crumb, index) => (
				<li
					key={index}
					className={cn(
						"pb-0",
						index > 0 &&
							"pl-2 before:float-left before:pr-2 before:text-[rgba(33,37,41,0.75)] before:content-['→']"
					)}
				>
					{crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : crumb.label}
				</li>
			))}
		</ol>
	</nav>
);
/** The "Volume 1" and "Volume 1 Number 2" headings used on volume and issue pages. */
export const DisplayHeading = ({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) => (
	<h2
		className={cn(
			"mt-8 mb-1 text-[calc(1.375rem+1.5vw)] leading-[1.2] font-light xl:text-[2.5rem]",
			className
		)}
	>
		{children}
	</h2>
);
