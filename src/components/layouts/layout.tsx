import type { ReactNode } from "react";

import Header from "#/components/layouts/header";

import bgMobile from "#/images/background-home-mobile.jpg";
import bgTablet from "#/images/background-home-tablet.jpg";
import bgDesktop from "#/images/background-home-desktop.jpg";

interface Props {
	children: ReactNode;
}

export default function Layout({ children }: Props) {
	return (
		<div className="relative isolate grid grid-rows-[auto_1fr] min-block-svh">
			<Header />
			<main>{children}</main>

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
