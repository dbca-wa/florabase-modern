import type { ReactNode } from "react";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { HelpSidebar, type HelpPage } from "./HelpSidebar";

interface HelpLayoutProps {
	/** The page's name, shown as the smaller second line of the title. */
	subtitle: ReactNode;
	/** The entry in the help list to highlight. */
	active: HelpPage;
	children: ReactNode;
}

/** A help page: the Help title, the page's content and the list of help pages. */
export const HelpLayout = ({ subtitle, active, children }: HelpLayoutProps) => (
	<PageLayout
		preamble={
			<Preamble>
				<PageTitle subtitle={subtitle}>Help</PageTitle>
			</Preamble>
		}
		mainClassName="lg:w-9/12 lg:flex-none"
		sidebar={<HelpSidebar active={active} />}
	>
		{children}
	</PageLayout>
);
