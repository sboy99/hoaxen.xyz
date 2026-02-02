import type { Component } from "solid-js";
import { Container } from "@/components/ui";
import { cn } from "@/lib";

const Header: Component = () => {
	return (
		<header class={cn("border-b border-border-subtle py-4")}>
			<Container class="flex items-center justify-between">
				<a
					href="/"
					class="font-semibold text-text hover:text-accent transition-colors"
				>
					Portfolio
				</a>
				<nav class="flex gap-6">
					<a
						href="#about"
						class="text-text-muted hover:text-accent transition-colors"
					>
						About
					</a>
					<a
						href="#projects"
						class="text-text-muted hover:text-accent transition-colors"
					>
						Projects
					</a>
					<a
						href="#contact"
						class="text-text-muted hover:text-accent transition-colors"
					>
						Contact
					</a>
				</nav>
			</Container>
		</header>
	);
};

export default Header;
