import { Separator as BaseSeparator } from "@base-ui/react";

import { cn } from "#/utils/class-helper";

interface Props extends Omit<BaseSeparator.Props, "className"> {
	className?: string;
}

export function Separator({
	orientation = "horizontal",
	className,
	...props
}: Props) {
	return (
		<BaseSeparator
			orientation={orientation}
			{...props}
			className={cn(
				"bg-text-white/20",
				orientation === "horizontal"
					? "block-px inline-full"
					: "block-full inline-px",
				className,
			)}
		/>
	);
}
