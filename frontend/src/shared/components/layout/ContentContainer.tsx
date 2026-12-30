import type { ReactNode } from "react";
import { PageMessage } from "@/shared/components/feedback/PageMessage";
import { cn } from "@/shared/utils";

interface PageLayoutProps {
	/** Content above the main column, such as the page title or an introduction. */
	preamble?: ReactNode;
	/** Content beside the main column on large screens. */
	sidebar?: ReactNode;
	/** Column classes for the main content. Defaults to the full width. */
	mainClassName?: string;
	children: ReactNode;
}

/**
 * The page frame used under the header: an optional preamble, then a row with
 * the main content and an optional sidebar.
 */
export const PageLayout = ({
	preamble,
	sidebar,
	mainClassName,
	children,
}: PageLayoutProps) => (
	<>
		{preamble}
		<div id="main-container" className="container-fb">
			<div className="-mx-3 flex flex-wrap">
				<main
					id="main-content"
					className={cn(
						"end-marker w-full min-w-0 flex-1 basis-0 px-3",
						mainClassName
					)}
				>
					<PageMessage />
					{children}
				</main>
				{sidebar}
			</div>
		</div>
	</>
);

/** The standard preamble: a container with the page's breadcrumb and title. */
export const Preamble = ({ children }: { children: ReactNode }) => (
	<div
		id="preamble-container"
		className="container-fb mt-[calc(1.425rem+2.1vw)] xl:mt-12"
	>
		<div className="-mx-3 flex flex-wrap">
			<div className="w-full px-3">{children}</div>
		</div>
	</div>
);

/** The routed page content. */
const ContentContainer = ({ children }: { children: ReactNode }) => (
	<>{children}</>
);

export default ContentContainer;
