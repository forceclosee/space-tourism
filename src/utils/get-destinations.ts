import type { RawData } from "#/types";
import type { SlugifiedDestinationName } from "#/lib/schema/search-schema";
import { slugify } from "#/utils/slugify";

import moonImage from "#/images/image-moon.webp";
import marsImage from "#/images/image-mars.webp";
import europaImage from "#/images/image-europa.webp";
import titanImage from "#/images/image-titan.webp";

export function getDestinations(rawData: RawData) {
	const destinations = rawData.destinations.map((destination) => {
		const slugifiedName = slugify(destination.name) as SlugifiedDestinationName;

		const images = {
			moon: moonImage,
			mars: marsImage,
			europa: europaImage,
			titan: titanImage,
		} as const satisfies Record<SlugifiedDestinationName, string>;

		return {
			...destination,
			slugifiedName: slugifiedName,
			images: images[slugifiedName],
		};
	});

	return destinations;
}
