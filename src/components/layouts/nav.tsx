import { For } from "#/lib/rendering-helper";
import { navLinks } from "#/lib/navLinks";

import { Link } from "#/components/ui/link";

export default function Nav() {
	return (
		<nav className="hidden shrink-0 bg-text-white/8 ps-preset-1000 pe-preset-500 font-sans-condensed tracking-100 backdrop-blur-2xl md:block lg:ps-37.75 lg:pe-preset-800">
			<ul className="flex gap-preset-600 *:shrink-0">
				<For each={navLinks} keyExtractor={(link) => link.label.number}>
					{(link) => (
						<li>
							<Link variant="nav" {...link} className="gap-3 overlay-underline">
								<span aria-hidden>{link.label.number}</span>
								<span className="text-text-white/70">{link.label.text}</span>
							</Link>
						</li>
					)}
				</For>
			</ul>
		</nav>
	);
}
