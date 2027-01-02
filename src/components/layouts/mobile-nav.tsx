import { useId, useRef, useState } from "react";
import { FocusTrap } from "focus-trap-react";

import { Show } from "#/lib/rendering-helper";
import { useOutsideClick } from "#/hooks/use-outside-click";
import { usePreventScroll } from "#/hooks/use-prevent-scroll";
import { useDelayUnmount } from "#/hooks/use-delay-unmount";
import { cn } from "#/utils/class-helper";

import NavLinks from "#/components/layouts/navLinks";
import { Button } from "#/components/ui/button";

export default function MobileNav() {
	const containerRef = useRef<HTMLDivElement>(null);

	const menuId = useId();

	const [isOpen, setIsOpen] = useState(false);

	const { shouldRender, handleAnimationEnd } = useDelayUnmount(isOpen);

	// close dropdown on outside click
	useOutsideClick({
		ref: containerRef,
		isOpen: isOpen,
		onClose: () => setIsOpen(false),
	});

	// disable page scrolling when dropdown open
	usePreventScroll(isOpen);

	return (
		<FocusTrap active={isOpen}>
			<div
				ref={containerRef}
				className="grid items-center min-block-22 md:hidden">
				<Button
					variant="hamburger"
					onClick={() => setIsOpen((prev) => !prev)}
					className="group hamburger-transition-timing flex-col gap-1.5 *:bg-text-white *:block-0.5 *:inline-5"
					aria-label="Open menu"
					aria-expanded={isOpen}
					aria-controls={menuId}>
					<span
						className={cn("translate-y-0 rotate-0", {
							"translate-y-2 rotate-45": isOpen,
						})}
						aria-hidden
					/>

					<span
						className={cn("opacity-100", {
							"opacity-0": isOpen,
						})}
						aria-hidden
					/>

					<span
						className={cn("translate-y-0 rotate-0", {
							"-translate-y-2 -rotate-45": isOpen,
						})}
						aria-hidden
					/>
				</Button>

				<Show when={shouldRender}>
					<nav
						id={menuId}
						onTransitionEnd={handleAnimationEnd}
						className={cn(
							"absolute inset-y-0 inset-e-0 z-menu shrink-0 bg-text-white/8 pbs-32.75 font-sans-condensed tracking-100 backdrop-blur-2xl motion-safe:translate-x-full motion-safe:transition-[translate] motion-safe:duration-500 motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:duration-200 motion-safe:starting:translate-x-full motion-reduce:starting:opacity-0",
							{ "motion-safe:translate-x-0 motion-reduce:opacity-100": isOpen },
						)}>
						<NavLinks variant="mobile" />
					</nav>
				</Show>
			</div>
		</FocusTrap>
	);
}
