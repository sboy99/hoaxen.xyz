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
		primary: "bg-green-700 text-white hover:bg-green-800",
		secondary: "border border-green-700 text-green-700 hover:bg-green-50",
		ghost: "text-green-700 hover:bg-green-50",
	};
	return <button class={cn(base, variants[variant], className)} {...rest} />;
};

export default Button;
