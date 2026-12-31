import { Logo } from "../icons/logo";
import MobileNav from "./mobile-nav";
import Nav from "./nav";

export default function Header() {
	return (
		<header className="mx-auto flex items-center justify-between gap-preset-500 ps-preset-300 pe-4.5 inline-full max-inline-header-max-width md:ps-preset-500 md:pe-0 lg:py-10 lg:ps-preset-800">
			<Logo className="shrink-0" />

			<span
				aria-hidden
				className="relative z-1 -me-12 hidden translate-x-6 bg-text-white/20 block-px inline-full lg:block"></span>

			<Nav />

			<MobileNav />
		</header>
	);
}
