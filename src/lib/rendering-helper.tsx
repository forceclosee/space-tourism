import { type ReactNode, Children, isValidElement, Fragment } from "react";

// ==========================================
// 1. <Show />
// ==========================================
export interface ShowProps<T> {
	when: T | undefined | null | false;
	fallback?: ReactNode;
	children: ReactNode | ((item: NonNullable<T>) => ReactNode);
}

export function Show<T>({ when, fallback = null, children }: ShowProps<T>) {
	if (!when) {
		return <>{fallback}</>;
	}

	const safeChildren =
		typeof children === "function"
			? (children as (item: NonNullable<T>) => ReactNode)(
					when as NonNullable<T>,
				)
			: children;

	return <>{safeChildren}</>;
}

// ==========================================
// 2. <Switch /> & <Match />
// ==========================================
export interface MatchProps<T> {
	when: T | undefined | null | false;
	children: ReactNode | ((item: NonNullable<T>) => ReactNode);
}

export function Match<T>({ children }: MatchProps<T>) {
	return <>{children}</>;
}

export interface SwitchProps {
	fallback?: ReactNode;
	children: ReactNode;
}

export function Switch({ fallback = null, children }: SwitchProps) {
	let matchedChild: ReactNode = fallback;
	let hasMatched = false;

	Children.forEach(children, (child) => {
		if (hasMatched) return;

		if (isValidElement<MatchProps<unknown>>(child) && child.type === Match) {
			const { when, children: matchChildren } = child.props;
			if (when) {
				hasMatched = true;
				matchedChild =
					typeof matchChildren === "function"
						? (matchChildren as (item: unknown) => ReactNode)(when)
						: matchChildren;
			}
		}
	});

	return <>{matchedChild}</>;
}

// ==========================================
// 3. <For />
// ==========================================
export interface ForProps<T> {
	each: readonly T[] | undefined | null;
	fallback?: ReactNode;
	keyExtractor?: (item: T, index: number) => string | number;
	children: (item: T, index: number) => ReactNode;
}

export function For<T>({
	each,
	fallback = null,
	keyExtractor,
	children,
}: ForProps<T>) {
	if (!each || each.length === 0) {
		return <>{fallback}</>;
	}

	return (
		<>
			{each.map((item, index) => {
				const autoKey =
					typeof item === "object" && item !== null && "id" in item
						? String((item as Record<string, unknown>).id)
						: index;

				const key = keyExtractor ? keyExtractor(item, index) : autoKey;

				return <Fragment key={key}>{children(item, index)}</Fragment>;
			})}
		</>
	);
}
