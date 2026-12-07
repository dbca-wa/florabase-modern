import { Link } from "react-router";
import { HelpLayout } from "@/features/help";
import { FbCard, FbCardBody } from "@/shared/components/layout/FbCard";
import { fbButton } from "@/shared/components/ui/custom/fb-button";

const HelpKeysPage = () => (
	<HelpLayout subtitle="Interactive Keys" active="keys">
		<p>
			To run some of the Interactive Keys provided in Florabase, you will need
			to install some extra software. Interactive Keys give you access to an an
			expert at your finger tips. The tools they have written help you to
			identify plants, fungi and algae in Florabase. The{" "}
			<strong>tutorials</strong> may also be handy to help explain how the
			software works.
		</p>
		<p>
			After installing the software, visit a page that allows you to download a
			key and click the link. The software should be started automatically by
			your browser.
		</p>
		<h2>Lucid</h2>
		<p>
			Some of our keys are written using{" "}
			<a href="http://lucidcentral.com">Identic’s Lucid software</a>. As of
			February 2017, the keys we provide do not require you to install any
			additional software as they run in your web browser. The only requirement
			is that you have enabled Javascript in your web browser.
		</p>
		<h2>DELTA System</h2>
		<p>
			Some of our keys are written using the DELTA System. These keys require
			that you install the Intkey software, which is available from several
			places:
		</p>
		<p className="my-12">
			<Link to="/keys/" className={fbButton("secondary", "lg", "")}>
				<strong>I’ve installed the DELTA software, take me to the keys!</strong>
			</Link>
		</p>
		<FbCard className="mb-4">
			<FbCardBody>
				<h3 className="mt-0 mb-2 text-inherit text-[calc(1.25833rem+0.09996vw)] xl:text-[1.3333rem]">
					Windows, Macintosh, Linux (Open DELTA)
				</h3>
				<p className="last:mb-0">
					Download the version appropriate for your operating system. For
					Windows users, be sure to choose the installer{" "}
					<strong>without JRE</strong>.
				</p>
				<p className="last:mb-0">
					<em>
						Unless there are reasons to do so, you should choose this software
						over the older CSIRO DELTA project.
					</em>
				</p>
				<p className="last:mb-0">
					This software is the Atlas of Living Australia-funded Open DELTA, a
					rewrite of CSIRO DELTA (<em>see below</em>) enabling it to be used on
					any operating system that runs Java.
				</p>
				<a
					href="https://www.java.com/en/download/"
					className={fbButton("primary", "md", "[&+&]:ml-4")}
				>
					1. Download and install Java
				</a>{" "}
				<a
					href="https://downloads.ala.org.au/p/Open%20DELTA"
					className={fbButton("primary", "md", "[&+&]:ml-4")}
				>
					2. Download the Open DELTA software
				</a>
			</FbCardBody>
		</FbCard>
		<FbCard className="mb-6">
			<FbCardBody>
				<h3 className="mt-0 mb-2 text-inherit text-[calc(1.25833rem+0.09996vw)] xl:text-[1.3333rem]">
					Windows-only (CSIRO DELTA)
				</h3>
				<p className="last:mb-0">
					This software requires Windows (from 95 through to XP) although there
					are ways to install it on later versions. Instructions on installing
					this software on later and earlier versions of Windows are available
					from the install page.
				</p>
				<a
					href="https://www.delta-intkey.com/www/programs.htm"
					className={fbButton("primary", "md", "[&+&]:ml-4")}
				>
					Download the CSIRO DELTA software
				</a>
			</FbCardBody>
		</FbCard>
		<h2>Tutorials</h2>
		<ul className="list-disc pl-5">
			<li>
				<a href="/help/keys/intkey_tutorial.pdf">DELTA Intkey Tutorial</a>
			</li>
			<li>
				<a href="/help/keys/wagenera_guide.pdf">
					Western Australian Genera and Families of Flowering Plants (WAGenera)
					Key User Guide
				</a>
			</li>
		</ul>
	</HelpLayout>
);

export default HelpKeysPage;
