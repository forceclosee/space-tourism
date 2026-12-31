import { cn } from "#/utils/class-helper";

interface Props {
	className?: string;
}

export function Logo({ className }: Props) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="48"
			height="48"
			viewBox="0 0 48 48"
			className={cn("block-10 inline-10 md:block-12 md:inline-12", className)}
			aria-hidden>
			<g fill="none" fillRule="evenodd">
				<circle cx="24" cy="24" r="24" fill="#FFF" />
				<path
					fill="#0B0D17"
					d="M24 0c0 16-8 24-24 24 15.718.114 23.718 8.114 24 24 0-16 8-24 24-24-16 0-24-8-24-24z"
				/>
			</g>
		</svg>
	);
}
