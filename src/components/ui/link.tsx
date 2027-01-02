import type { ComponentPropsWithRef } from "react";
import { createLink, type LinkComponent } from "@tanstack/react-router";

import { cn } from "#/utils/class-helper";

export interface LinkProps extends ComponentPropsWithRef<"a"> {
	variant?: "plain" | "primary" | "nav" | "cta" | "tab";
}

const BaseLink = ({
	ref,
	variant = "primary",
	children,
	className,
	...props
}: LinkProps) => {
	return (
		<a
			ref={ref}
			className={cn(
				"cursor-pointer trim-text *:shrink-0",
				{
					"flex items-center justify-center max-inline-max active:not-aria-disabled:scale-95":
						variant !== "tab",
				},
				{
					"rounded-lg px-4 text-text transition-[scale] duration-200 max-block-max min-block-10 squircle":
						variant === "primary",
				},
				{
					"text-text-white uppercase min-block-24": variant === "nav",
				},
				{
					"rounded-full bg-text-white font-serif text-fluid-500 text-bg transition-[background-color,box-shadow,scale] duration-400 min-block-36 min-inline-36 hover:text-bg/70 hover:shadow-[0_0_0_5.5rem] hover:shadow-text-white/10 md:min-block-68 md:min-inline-68":
						variant === "cta",
				},
				{ "uppercase max-block-max": variant === "tab" },
				className,
			)}
			{...props}>
			{children}
		</a>
	);
};

const CreatedLinkComponent = createLink(BaseLink);

export const Link: LinkComponent<typeof BaseLink> = (props) => {
	return (
		<CreatedLinkComponent
			preload={"intent"}
			activeOptions={{
				includeSearch: false,
			}}
			{...props}
		/>
	);
};
