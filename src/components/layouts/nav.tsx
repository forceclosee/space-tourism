import NavLinks from "#/components/layouts/navLinks";

export default function Nav() {
	return (
		<nav className="hidden shrink-0 bg-text-white/8 ps-preset-1000 pe-preset-500 font-sans-condensed tracking-100 backdrop-blur-2xl md:block lg:ps-37.75 lg:pe-preset-800">
			<NavLinks variant="desktop" />
		</nav>
	);
}
