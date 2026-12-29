import type { NuytsiaVolumeDetail } from "@/shared/types";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { mediaUrl } from "@/shared/utils";
import { issueBreadcrumbTitle } from "../utils/nuytsia.format";
import { ArticleSummary } from "./ArticleSummary";
import { DisplayHeading, NuytsiaBreadcrumb } from "./NuytsiaLayout";
const VolumeSummary = ({ detail }: { detail: NuytsiaVolumeDetail }) => {
	const { volume } = detail;
	const pdfTitle = `PDF of Volume ${volume.number} is not yet available.`;
	return (
		<>
			<DisplayHeading>{`Volume ${volume.number}`}</DisplayHeading>
			{volume.title && (
				<h3 className="mt-0 mb-1 font-heading text-[calc(1.3rem+0.6vw)] leading-[1.2] font-medium text-fb-secondary xl:text-[1.75rem]">
					{volume.title}
				</h3>
			)}
			<div className="mb-8 text-sm text-black/50">{volume.doi}</div>
			<p>
				{volume.pdf_url ? (
					<a href={mediaUrl(volume.pdf_url)} className={fbButton("primary")}>
						PDF
					</a>
				) : (
					<button
						type="button"
						className={fbButton("primary")}
						disabled
						title={pdfTitle}
					>
						PDF
					</button>
				)}
			</p>
		</>
	);
};
/** A volume's breadcrumb, cover, permalink and PDF button, then its issues and articles. */
export const VolumeDetailView = ({
	detail,
}: {
	detail: NuytsiaVolumeDetail;
}) => {
	const { volume, issues } = detail;
	return (
		<>
			<NuytsiaBreadcrumb
				crumbs={[
					{ label: <em>Nuytsia</em>, to: "/nuytsia" },
					{ label: "All Issues", to: "/nuytsia/issues" },
					{ label: `Volume ${volume.number}` },
				]}
			/>
			{volume.cover_url ? (
				<div className="-mx-3 flex flex-wrap">
					<div className="w-full px-3 md:w-1/3">
						<img
							src={mediaUrl(volume.cover_url)}
							className="h-auto max-w-full"
							alt={`Cover of Volume ${volume.number}`}
						/>
					</div>
					<div className="w-full px-3 md:w-2/3">
						<VolumeSummary detail={detail} />
					</div>
				</div>
			) : (
				<VolumeSummary detail={detail} />
			)}
			{issues.map(({ issue, articles }) => (
				<section key={issue.id}>
					<h3 className="mt-6 mb-1 font-heading text-xl leading-[1.2] font-medium text-black/50">
						{issueBreadcrumbTitle(issue)}
					</h3>
					<hr className="mt-1 mb-6 border-t border-fb-secondary opacity-25" />
					{articles.map((article) => (
						<ArticleSummary key={article.id} article={article} headingAs="h4" />
					))}
				</section>
			))}
		</>
	);
};
