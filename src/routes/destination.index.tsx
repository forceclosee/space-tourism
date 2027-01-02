import { createFileRoute } from "@tanstack/react-router";

import data from "#/data/data.json";

import { destinationSearchSchema } from "#/lib/schema/search-schema";
import { getDestinations } from "#/utils/get-destinations";

import DestinationContent from "#/components/contents/destination-content";

import bgMobile from "#/images/background-destination-mobile.jpg";
import bgTablet from "#/images/background-destination-tablet.jpg";
import bgDesktop from "#/images/background-destination-desktop.jpg";

export const Route = createFileRoute("/destination/")({
	validateSearch: destinationSearchSchema,

	loader: () => {
		const destinations = getDestinations(data);

		return destinations;
	},

	component: Destination,
});

function Destination() {
	return (
		<div className="mx-auto grid grid-rows-[auto_1fr] gap-13 p-preset-300 block-full inline-full max-inline-content-max-width md:gap-17 md:p-preset-500 lg:gap-32 lg:px-14 lg:pbe-preset-1600">
			<h1 className="text-center md:text-start">
				<span className="text-text-white/60" aria-hidden>
					01
				</span>
				<span className="ms-5.5">Pick your destination</span>
			</h1>

			<DestinationContent />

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
