import type { ComponentPropsWithRef } from "react";
import { createLink, type LinkComponent } from "@tanstack/react-router";

import { cn } from "#/utils/class-helper";

interface Props extends ComponentPropsWithRef<"a"> {
	variant?: "plain" | "primary" | "nav";
}

const BaseLink = ({
	ref,
	variant = "primary",
	children,
	className,
	...props
}: Props) => {
	return (
		<a
			ref={ref}
			className={cn(
				"flex cursor-pointer items-center justify-center text-text duration-200 max-inline-max trim-text *:shrink-0 active:not-aria-disabled:scale-95",

				{
					"rounded-lg px-4 transition-[scale] max-block-max min-block-10 squircle":
						variant === "primary",
				},
				{
					"text-text-white uppercase min-block-24": variant === "nav",
				},
				className,
			)}
			{...props}>
			{children}
		</a>
	);
};

const CreatedLinkComponent = createLink(BaseLink);

export const Link: LinkComponent<typeof BaseLink> = (props) => {
	return <CreatedLinkComponent preload={"intent"} {...props} />;
};
