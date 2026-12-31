import { useState, useEffect } from "react";

export function useDelayUnmount(isOpen: boolean) {
	const [shouldRender, setShouldRender] = useState(isOpen);

	useEffect(() => {
		if (isOpen) {
			setShouldRender(true);
		}
	}, [isOpen]);

	const handleAnimationEnd = () => {
		if (!isOpen) {
			setShouldRender(false);
		}
	};

	return { shouldRender, handleAnimationEnd };
}
