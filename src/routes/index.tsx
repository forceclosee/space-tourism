import { createFileRoute } from "@tanstack/react-router";

import { Link } from "#/components/ui/link";

import bgMobile from "#/images/background-home-mobile.jpg";
import bgTablet from "#/images/background-home-tablet.jpg";
import bgDesktop from "#/images/background-home-desktop.jpg";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div className="mx-auto grid p-preset-300 block-full inline-full max-inline-content-max-width md:px-preset-500 md:py-preset-1600 lg:content-center">
			<div className="grid grid-rows-[auto_1fr] items-start justify-items-center gap-12 lg:grid-cols-2 lg:grid-rows-1 lg:items-end lg:justify-items-start">
				<div className="text-center max-block-max lg:text-start">
					<h1 className="grid gap-2">
						<span className="font-sans-condensed text-fluid-400 tracking-200">
							So, you want to travel to
						</span>
						<span className="font-serif text-fluid-1200 lg:leading-[1.3]">
							Space
						</span>
					</h1>

					<p className="mbs-2.5">
						Let’s face it; if you want to go to space, you might as well
						genuinely go to outer space and not hover kind of on the edge of it.
						Well sit back, and relax because we’ll give you a truly out of this
						world experience!
					</p>
				</div>

				<Link
					variant="cta"
					to="/destination"
					search={{
						destination: "moon",
					}}
					className="self-center uppercase lg:justify-self-end">
					Explore
				</Link>
			</div>

			<picture className="absolute inset-0 z-bg" aria-hidden>
				<source media="(width >= 64rem)" srcSet={bgDesktop} />
				<source media="(width >= 46rem)" srcSet={bgTablet} />
				<img
					src={bgMobile}
					alt=""
					className="origin-center object-cover block-full inline-full"
					loading="lazy"
				/>
			</picture>
		</div>
	);
}
