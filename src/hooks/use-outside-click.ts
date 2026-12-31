import { useEffect, type RefObject } from "react";

interface Params {
	ref: RefObject<HTMLElement | null>;
	isOpen: boolean;
	onClose: () => void;
}

export function useOutsideClick({ ref, isOpen, onClose }: Params) {
	const element = ref.current;

	useEffect(() => {
		if (!element) {
			return;
		}

		if (!isOpen) return;

		const handleOutsideClick = (e: MouseEvent) => {
			if (!element.contains(e.target as Node)) {
				onClose();
			}
		};

		document.addEventListener("mousedown", handleOutsideClick);
		return () => document.removeEventListener("mousedown", handleOutsideClick);
	}, [isOpen, onClose, element]);
}
