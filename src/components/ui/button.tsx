import { cn } from "#/utils/class-helper";
import { Button as BaseButton } from "@base-ui/react/button";

export interface ButtonProps extends Omit<BaseButton.Props, "className"> {
	className?: string;
	variant?: "plain" | "primary" | "hamburger";
}

export function Button({
	className,
	variant = "primary",
	type = "button",
	...props
}: ButtonProps) {
	return (
		<BaseButton
			type={type}
			{...props}
			className={cn(
				"flex cursor-pointer items-center justify-center text-text trim-text *:shrink-0 active:not-disabled:scale-95 disabled:cursor-not-allowed",
				{
					"bg-bg-element rounded-lg px-4 transition-[scale] duration-200 max-block-max min-block-10.75 squircle":
						variant === "primary",
				},
				{
					"relative z-menu-trigger p-2": variant === "hamburger",
				},
				className,
			)}
		/>
	);
}
