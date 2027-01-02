import { getRouteApi } from "@tanstack/react-router";

import { For } from "#/lib/rendering-helper";
import type { SlugifiedDestinationName } from "#/lib/schema/search-schema";

import { Link } from "#/components/ui/link";
import { Separator } from "#/components/ui/separator";
import { Tabs } from "#/components/ui/tabs";

const routeApi = getRouteApi("/destination/");

export default function DestinationContent() {
	const destinations = routeApi.useLoaderData();

	const { destination: currentDestinationName } = routeApi.useSearch();

	const currentDestination = destinations.find((destination) => {
		return destination.slugifiedName === currentDestinationName;
	});

	return (
		<div className="grid content-center justify-items-center gap-13 max-block-max md:gap-19 lg:grid-cols-2 lg:gap-preset-1600">
			<img
				src={currentDestination ? currentDestination?.images : ""}
				alt={currentDestination ? `The ${currentDestination.name}` : ""}
				className="max-inline-[46%] md:max-inline-[44%] lg:max-inline-[97%]"
			/>

			<Tabs.Root<SlugifiedDestinationName>
				variant="destination"
				value={currentDestinationName}>
				<Tabs.List variant="destination">
					<For
						each={destinations}
						keyExtractor={(destination) => destination.slugifiedName}>
						{(destination) => (
							<Tabs.Tab<SlugifiedDestinationName>
								variant="destination"
								value={destination.slugifiedName}
								nativeButton={false}
								render={
									<Link
										variant="tab"
										to="/destination"
										search={{ destination: destination.slugifiedName }}
									/>
								}>
								{destination.name}
							</Tabs.Tab>
						)}
					</For>
				</Tabs.List>

				<For
					each={destinations}
					keyExtractor={(destination) => destination.slugifiedName}>
					{(destination) => (
						<Tabs.Panel<SlugifiedDestinationName>
							variant="destination"
							value={destination.slugifiedName}>
							<article className="text-center lg:text-start">
								<div>
									<h2>{destination.name}</h2>
									<p className="mbs-4">{destination.description}</p>
								</div>

								<Separator className="mbs-5.75 lg:mbs-9.5" />

								<div className="mbs-7 grid gap-x-preset-300 gap-y-4.5 uppercase md:grid-cols-2 lg:mbs-11">
									<div>
										<h3>Avg. distance</h3>
										<p className="mbs-1 font-serif text-800 text-text-white">
											{destination.distance}
										</p>
									</div>

									<div>
										<h3>Est. travel time</h3>
										<p className="mbs-1 font-serif text-800 text-text-white">
											{destination.travel}
										</p>
									</div>
								</div>
							</article>
						</Tabs.Panel>
					)}
				</For>
			</Tabs.Root>
		</div>
	);
}
