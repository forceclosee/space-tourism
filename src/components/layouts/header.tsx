import { Separator } from "#/components/ui/separator";
import { Logo } from "#/components/icons/logo";
import MobileNav from "#/components/layouts/mobile-nav";
import Nav from "#/components/layouts/nav";
import { Link } from "#/components/ui/link";

export default function Header() {
	return (
		<header className="mx-auto flex items-center justify-between gap-preset-500 ps-preset-300 pe-4.5 inline-full max-inline-header-max-width md:ps-preset-500 md:pe-0 lg:py-10 lg:ps-preset-800">
			<Link to="/">
				<Logo className="shrink-0" />
			</Link>

			<Separator className="relative z-1 -me-12 hidden translate-x-6 lg:block" />

			<Nav />

			<MobileNav />
		</header>
	);
}
