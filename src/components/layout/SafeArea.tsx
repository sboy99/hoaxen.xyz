import type { Component, JSX } from "solid-js";
import { cn } from "@/lib";

type SafeAreaProps = JSX.HTMLAttributes<HTMLDivElement> & {
	/** Apply horizontal padding only (e.g. for full-bleed sections with side safe zone) */
	axis?: "x" | "y" | "all";
	class?: string;
};

/**
 * Wraps content in a safe area with consistent padding from viewport edges
 * (Brittany Chiang–style content zone). Uses CSS variables from index.css.
 */
const SafeArea: Component<SafeAreaProps> = (props) => {
	const { axis = "all", class: className, ...rest } = props;
	const paddingClass =
		axis === "x"
			? "px-[var(--safe-area-content-x)]"
			: axis === "y"
				? "py-[var(--safe-area-content-y)]"
				: "px-[var(--safe-area-content-x)] py-[var(--safe-area-content-y)]";
	return <div class={cn("min-w-0", paddingClass, className)} {...rest} />;
};

export default SafeArea;
