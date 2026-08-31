import { useUIStore } from "@/app/providers/store.provider";
import { cn } from "@/shared/utils";
import { observer } from "mobx-react-lite";
import type { ReactNode } from "react";

const ContentContainer = observer(({ children }: { children: ReactNode }) => {
	const uiStore = useUIStore();

	return (
		<main
			className={
				"mobile-padding md:tablet-padding lg:desktop-padding pt-14 flex-1 text-black"
			}
		>
			<div className="p-4">{children}</div>
		</main>
	);
});

export default ContentContainer;
