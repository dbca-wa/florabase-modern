import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { SquareQuestionIcon } from "../icons";

const HERO_IMAGES = [
	{ src: "/images/97050.jpg", title: "Babingtonia peteriana by Robert Davis" },
	{ src: "/images/67957.jpg", title: "Chaetomorpha linum by John Huisman" },
	{ src: "/images/97182.jpg", title: "Amyema preissii by Robert Davis" },
	{
		src: "/images/62408.jpg",
		title: "Scutellinia scutellata by Neale Bougher",
	},
];

const SEARCH_TIP =
	"Search the WA flora using basic word querying. The wildcard characters * and % may be used. Advanced Search is available for more complex searches.";

/**
 * The green band under the menu bar: four photographs on the home page, then
 * the quick name search.
 */
const HeaderSearch = () => {
	const { pathname, search } = useLocation();
	const navigate = useNavigate();
	const current =
		pathname === "/search/quick" ? new URLSearchParams(search).get("q") : null;
	const [query, setQuery] = useState(current ?? "");

	const submit = (event: FormEvent) => {
		event.preventDefault();
		const q = query.trim();
		navigate(q ? `/search/quick?q=${encodeURIComponent(q)}` : "/search/quick");
	};

	return (
		<header className="relative z-[100] border-b-2 border-fb-brand-dark bg-fb-brand-light text-fb-light print:hidden">
			{pathname === "/" && (
				<div className="hidden overflow-x-hidden border-0 p-0 text-[0] whitespace-nowrap lg:block">
					{HERO_IMAGES.map((image) => (
						<img
							key={image.src}
							src={image.src}
							title={image.title}
							alt={`Image of ${image.title}`}
							className="inline max-w-[25vw]"
						/>
					))}
				</div>
			)}
			<div className="container-fb">
				<div id="quick" className="w-full pt-4 pb-10">
					<div className="text-right">
						<Link
							to="/search/advanced"
							className="text-fb-light no-underline hover:text-fb-light hover:underline"
							title="Search the WA Flora using the Advanced Search form"
						>
							Advanced Search
						</Link>
					</div>
					<form role="search" onSubmit={submit}>
						<div className="flex w-full items-stretch">
							<label htmlFor="q" className="sr-only">
								Search Names
							</label>
							<input
								type="search"
								id="q"
								name="q"
								value={query}
								onChange={(event) => setQuery(event.target.value)}
								placeholder="Search Names"
								title={SEARCH_TIP}
								className="min-w-0 flex-auto appearance-none border border-fb-border bg-white px-3 py-1.5 text-base leading-6 text-fb-body placeholder:text-[rgba(33,37,41,0.75)] focus:relative focus:z-[5] focus:border-[#9fc2f2] focus:shadow-[0_0_0_0.25rem_rgba(63,132,229,0.25)] focus:outline-none"
							/>
							<button
								type="submit"
								className="-ml-px cursor-pointer border border-fb-primary bg-fb-primary px-3 py-1.5 text-base leading-6 text-white hover:border-[#3670c3] hover:bg-[#3670c3]"
							>
								Go
							</button>
							<Link
								to="/help/searches"
								title="Get help with searching Florabase"
								aria-label="Get help with searching Florabase"
								className="-ml-px flex items-center rounded-r-fb border border-fb-secondary bg-fb-secondary px-3 py-1.5 text-white hover:border-[#575757] hover:bg-[#575757] hover:text-white"
							>
								<SquareQuestionIcon className="h-5 w-[1.125rem]" />
							</Link>
						</div>
					</form>
				</div>
			</div>
		</header>
	);
};

export default HeaderSearch;
