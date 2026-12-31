import { Link } from "#/components/ui/link";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div className="mx-auto grid p-preset-300 block-full inline-full max-inline-content-max-width md:px-preset-500 md:py-preset-1600 lg:content-end">
			<div className="grid grid-rows-[auto_1fr] items-start justify-items-center gap-12 lg:grid-cols-2 lg:grid-rows-1 lg:content-end lg:items-end lg:justify-items-start">
				<div className="text-center max-block-max lg:text-start">
					<h1 className="grid gap-2 uppercase">
						<span className="font-sans-condensed text-fluid-400 tracking-200">
							So, you want to travel to
						</span>
						<span className="font-serif text-fluid-1200">Space</span>
					</h1>

					<p className="mbs-2.5 text-fluid-300 leading-[1.8]">
						Let’s face it; if you want to go to space, you might as well
						genuinely go to outer space and not hover kind of on the edge of it.
						Well sit back, and relax because we’ll give you a truly out of this
						world experience!
					</p>
				</div>

				<Link
					variant="cta"
					to="/destination"
					className="self-center uppercase lg:justify-self-end">
					Explore
				</Link>
			</div>
		</div>
	);
}
