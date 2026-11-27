import { useLocation } from "react-router";
import {
	WageneraAbout,
	WageneraReferenceNotes,
	WageneraReferences,
} from "@/features/keys";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

const TITLE = "Western Australian Genera and Families of Flowering Plants";

/** The WAGenera key's project details, or its list of references. */
const BrowseKeyWageneraPage = () => {
	const { pathname } = useLocation();
	const references = pathname.replace(/\/+$/, "").endsWith("/references");
	return (
		<PageLayout
			mainClassName={references ? "lg:w-3/4 lg:flex-none" : undefined}
			sidebar={references ? <WageneraReferenceNotes /> : undefined}
			preamble={
				<Preamble>
					<PageTitle
						subtitle={references ? "References" : "An Interactive Key"}
					>
						{TITLE}
					</PageTitle>
				</Preamble>
			}
		>
			{references ? <WageneraReferences /> : <WageneraAbout />}
		</PageLayout>
	);
};

export default BrowseKeyWageneraPage;
