import { Link } from "#/components/ui/link";
import { For } from "#/lib/rendering-helper";
import { cn } from "#/utils/class-helper";
import { linkOptions } from "@tanstack/react-router";

// update link setelah route terbentuk

interface Props {
	variant: "mobile" | "desktop";
}

export default function NavLinks({ variant }: Props) {
	return (
		<ul
			className={cn(
				"flex *:shrink-0",
				{ "flex-col gap-6.75 *:shrink-0": variant === "mobile" },
				{ "gap-preset-600": variant === "desktop" },
			)}>
			<For each={navLinks} keyExtractor={(link) => link.label.number}>
				{(link) => (
					<li>
						<Link
							variant="nav"
							{...link}
							className={cn(
								"gap-3",
								{
									"justify-start border-e-3 border-transparent ps-preset-400 transition-[border-color] duration-300 min-block-0 min-inline-63.5 data-status:border-text-white":
										variant === "mobile",
								},
								{ "overlay-underline": variant === "desktop" },
							)}>
							<span aria-hidden>{link.label.number}</span>
							<span className="text-text-white/70">{link.label.text}</span>
						</Link>
					</li>
				)}
			</For>
		</ul>
	);
}

const navLinks = linkOptions([
	{
		to: "/",
		label: {
			number: "00",
			text: "Home",
		},
	},
	{
		to: "/destination",
		search: {
			destination: "moon",
		},
		label: {
			number: "01",
			text: "Destination",
		},
	},
	{
		to: "/",
		label: {
			number: "02",
			text: "Crew",
		},
	},
	{
		to: "/",
		label: {
			number: "03",
			text: "Technology",
		},
	},
]);
