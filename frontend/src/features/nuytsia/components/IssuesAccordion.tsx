import { useId, useState } from "react";
import { Link } from "react-router";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import type { NuytsiaIssue, NuytsiaVolume } from "@/shared/types";
import { cn } from "@/shared/utils";
import { displayPart, formatIssueDate } from "../utils/nuytsia.format";
export interface VolumeIssues {
	volume: NuytsiaVolume;
	issues: NuytsiaIssue[];
}
interface IssuesAccordionProps {
	groups: VolumeIssues[];
	/** The volume that holds the current issue; it starts open. */
	currentVolumeId: number | null;
}
const Chevron = ({ open }: { open: boolean }) => (
	<svg
		viewBox="0 0 16 16"
		className={cn(
			"ml-auto h-5 w-5 shrink-0 transition-transform duration-200",
			open && "rotate-180"
		)}
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden
	>
		<path d="m2 5 6 6 6-6" />
	</svg>
);
/** The volumes as an accordion, one open at a time, each listing its issues. */
export const IssuesAccordion = ({
	groups,
	currentVolumeId,
}: IssuesAccordionProps) => {
	const [chosen, setChosen] = useState<number | null | undefined>(undefined);
	const baseId = useId();
	const openId = chosen === undefined ? currentVolumeId : chosen;
	return (
		<div>
			{groups.map(({ volume, issues }, index) => {
				const open = openId === volume.id;
				const panelId = `${baseId}-${volume.id}`;
				return (
					<div
						key={volume.id}
						className={cn(
							"border border-[#dee2e6] bg-white text-[#212529] not-first:border-t-0",
							index === 0 && "rounded-t-fb",
							index === groups.length - 1 && "rounded-b-fb"
						)}
					>
						<h3 className="m-0 text-base font-normal">
							<button
								type="button"
								className={cn(
									"flex w-full cursor-pointer items-center px-5 py-4 text-left text-xl leading-[1.5] focus-visible:z-[3] focus-visible:shadow-[0_0_0_0.25rem_rgba(63,132,229,0.25)] focus-visible:outline-none",
									open
										? "bg-[#f4f7f2] font-semibold text-[#19355c]"
										: "bg-white font-normal text-[#212529]",
									index === 0 && "rounded-t-[calc(0.2rem-1px)]",
									index === groups.length - 1 &&
										!open &&
										"rounded-b-[calc(0.2rem-1px)]"
								)}
								aria-expanded={open}
								aria-controls={panelId}
								onClick={() => setChosen(open ? null : volume.id)}
							>
								Volume {volume.number}
								{volume.id === currentVolumeId && " (Current Issue)"}
								<Chevron open={open} />
							</button>
						</h3>
						<div id={panelId} hidden={!open}>
							<div className="px-5 py-4">
								<ul className="mb-4 list-none p-0">
									{issues.map((issue) => {
										const part = displayPart(issue.part);
										return (
											<li
												key={issue.id}
												className="border-b border-black/[0.176] bg-white px-4 py-2 last:border-b-0"
											>
												<Link
													to={`/nuytsia/issues/${issue.id}`}
													className="text-inherit no-underline hover:text-inherit hover:underline"
												>
													{part && (
														<>
															<strong>Number {part}</strong>
															<br />
														</>
													)}
													Pages {issue.pages},{" "}
													{formatIssueDate(issue.published_date)}
												</Link>
											</li>
										);
									})}
								</ul>
								<div className="mb-4 inline-flex align-middle">
									<Link
										to={`/nuytsia/volumes/${volume.id}`}
										className={fbButton(
											"light",
											"md",
											"mr-4 rounded-none first:rounded-l-fb last:rounded-r-fb"
										)}
									>
										Full Volume {volume.number}
									</Link>
									<Link
										to={`/search/advanced?reference=nuytsia+${volume.number}:`}
										className={fbButton(
											"light",
											"md",
											"rounded-none first:rounded-l-fb last:rounded-r-fb"
										)}
									>
										WA Taxa
									</Link>
								</div>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
};
