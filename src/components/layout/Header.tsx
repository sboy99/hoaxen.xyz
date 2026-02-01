import type { Component } from "solid-js";
import { Container } from "@/components/ui";
import { cn } from "@/lib";

const Header: Component = () => {
	return (
		<header class={cn("border-b border-zinc-200 py-4")}>
			<Container class="flex items-center justify-between">
				<a
					href="/"
					class="font-semibold text-zinc-900 hover:text-green-700 transition-colors"
				>
					Portfolio
				</a>
				<nav class="flex gap-6">
					<a
						href="#about"
						class="text-zinc-600 hover:text-green-700 transition-colors"
					>
						About
					</a>
					<a
						href="#projects"
						class="text-zinc-600 hover:text-green-700 transition-colors"
					>
						Projects
					</a>
					<a
						href="#contact"
						class="text-zinc-600 hover:text-green-700 transition-colors"
					>
						Contact
					</a>
				</nav>
			</Container>
		</header>
	);
};

export default Header;
