import type { ReactNode } from "react";

import Header from "#/components/layouts/header";

interface Props {
	children: ReactNode;
}

export default function Layout({ children }: Props) {
	return (
		<div className="relative isolate grid grid-rows-[auto_1fr] min-block-svh">
			<Header />
			<main>{children}</main>
		</div>
	);
}
