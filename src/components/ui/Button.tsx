import type { Component, JSX } from "solid-js";
import { cn } from "@/lib";

type ButtonProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: "primary" | "secondary" | "ghost";
	class?: string;
};

const Button: Component<ButtonProps> = (props) => {
	const { variant = "primary", class: className, ...rest } = props;
	const base =
		"inline-flex items-center justify-center rounded-lg px-4 py-2 font-medium transition-colors";
	const variants = {
		primary: "bg-accent text-primary-bg hover:bg-accent/90",
		secondary: "border border-accent text-accent hover:bg-accent-dim",
		ghost: "text-accent hover:bg-accent-dim",
	};
	return <button class={cn(base, variants[variant], className)} {...rest} />;
};

export default Button;
