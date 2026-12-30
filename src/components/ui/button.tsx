import { cn } from "#/utils/class-helper";
import { Button as BaseButton } from "@base-ui/react/button";

interface Props extends Omit<BaseButton.Props, "className"> {
	className?: string;
	variant?: "plain" | "primary";
}

export function Button({
	className,
	variant = "primary",
	type = "button",
	...props
}: Props) {
	return (
		<BaseButton
			type={type}
			{...props}
			className={cn(
				"flex cursor-pointer items-center justify-center font-medium text-text transition-[scale] duration-200 trim-text *:shrink-0 active:not-disabled:scale-95 disabled:cursor-not-allowed",
				{
					"bg-bg-element shadow-shadow rounded-lg px-4 shadow-sm max-block-max min-block-10.75 squircle":
						variant === "primary",
				},
				className,
			)}
		/>
	);
}
