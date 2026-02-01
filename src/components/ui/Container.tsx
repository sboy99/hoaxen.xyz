import type { Component, JSX } from "solid-js";
import { cn } from "@/lib";

type ContainerProps = JSX.HTMLAttributes<HTMLDivElement> & {
	size?: "sm" | "md" | "lg";
	class?: string;
};

const Container: Component<ContainerProps> = (props) => {
	const { size = "md", class: className, ...rest } = props;
	const sizes = {
		sm: "max-w-2xl",
		md: "max-w-4xl",
		lg: "max-w-6xl",
	};
	return (
		<div
			class={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizes[size], className)}
			{...rest}
		/>
	);
};

export default Container;
