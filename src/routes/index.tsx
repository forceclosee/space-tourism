import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div className="p-8">
			<h1 className="p-preset-25 text-4xl font-bold">
				Welcome to TanStack Start
			</h1>
			<p className="mt-4 text-fluid-400">
				Edit <code>src/routes/index.tsx</code> to get started.
			</p>
		</div>
	);
}
