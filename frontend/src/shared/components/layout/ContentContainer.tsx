import { cn } from "@/shared/utils";
import type { ReactNode } from "react";

const ContentContainer = ({ children }: { children: ReactNode }) => {
	return (
		<main className={cn("pt-14 flex-1 text-black")}>
			<div className="p-4">{children}</div>
		</main>
	);
};

export default ContentContainer;
