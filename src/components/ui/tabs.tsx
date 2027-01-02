import { cn } from "#/utils/class-helper";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";

interface SharedProps {
	className?: string;
	variant: "destination" | "crew" | "technology";
}

interface RootProps<T extends string>
	extends Omit<BaseTabs.Root.Props, "value" | "className">,
		SharedProps {
	value?: T;
}

function Root<T extends string>({
	className,
	variant,
	...props
}: RootProps<T>) {
	return (
		<BaseTabs.Root
			{...props}
			className={cn(
				"grid inline-full",
				{
					"grid-rows-[auto_1fr] justify-items-center gap-9 md:gap-10 lg:justify-items-start lg:gap-14.5":
						variant === "destination",
				},
				className,
			)}
		/>
	);
}

interface ListProps
	extends Omit<BaseTabs.List.Props, "className">,
		SharedProps {}

function List({ children, className, variant, ...props }: ListProps) {
	return (
		<BaseTabs.List
			{...props}
			className={cn(
				"relative z-1 flex",
				{ "gap-preset-400": variant === "destination" },
				className,
			)}>
			{children}
			<BaseTabs.Indicator
				className={cn(
					"absolute top-0 left-0 z-1 translate-x-(--active-tab-left) transition-[translate,width] duration-150 ease-in-out block-full inline-(--active-tab-width)",
					{
						"border-be-3 border-text-white": variant === "destination",
					},
					className,
				)}
			/>
		</BaseTabs.List>
	);
}

interface TabProps<T extends string>
	extends Omit<BaseTabs.Tab.Props, "value" | "className">,
		SharedProps {
	value: T;
}

function Tab<T extends string>({ className, variant, ...props }: TabProps<T>) {
	return (
		<BaseTabs.Tab
			{...props}
			className={cn(
				"font-sans-condensed text-fluid-200 tracking-100",
				{
					"border-be-3 border-transparent py-2.5 transition-colors duration-200 hover:border-be-3 hover:border-text-white/60 hover:text-text-white data-active:text-text-white":
						variant === "destination",
				},
				className,
			)}
		/>
	);
}

interface PanelProps<T extends string>
	extends Omit<BaseTabs.Panel.Props, "value" | "className"> {
	value: T;
}

function Panel<T extends string>(props: PanelProps<T>) {
	return <BaseTabs.Panel {...props} />;
}

export const Tabs = { Root, List, Panel, Tab };
