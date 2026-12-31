import {
	HeadContent,
	Outlet,
	Scripts,
	createRootRoute,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";

import { site } from "#/lib/site";

import globalCss from "#/styles/global.css?url";
import favicon from "/icon.svg";

import "@fontsource/barlow";
import "@fontsource/barlow-condensed";
import "@fontsource/bellefair";
import Layout from "#/components/layouts/layout";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1.0",
			},
			{
				name: "theme-color",
				media: "(prefers-color-scheme: light)",
				content: site.themeColor.light,
			},
			{
				name: "theme-color",
				media: "(prefers-color-scheme: dark)",
				content: site.themeColor.dark,
			},
			{
				title: `${site.title} | ${site.tagline}`,
			},
			{
				name: "author",
				content: site.author,
			},
			{
				name: "description",
				content: site.description,
			},

			// OG Tags
			{
				property: "og:title",
				content: `${site.title} | ${site.tagline}`,
			},
			{
				property: "og:description",
				content: site.description,
			},
			{
				property: "og:image",
				content: site.ogImage,
			},
			{
				property: "og:url",
				content: site.ogUrl,
			},
			{
				property: "og:type",
				content: "website",
			},
			{
				property: "og:site_name",
				content: site.title,
			},
		],
		links: [
			// favicon
			{
				rel: "icon",
				href: favicon,
				type: "image/svg+xml",
			},

			// css
			{
				rel: "stylesheet",
				href: globalCss,
			},
		],
	}),
	component: RootComponent,
});

function RootComponent() {
	return (
		<RootDocument>
			<Outlet />
		</RootDocument>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning className="bg-bg text-text">
			<head>
				<HeadContent />
			</head>
			<body suppressHydrationWarning className="relative">
				<Layout>{children}</Layout>
				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
