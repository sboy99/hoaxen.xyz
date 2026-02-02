import type { Component } from "solid-js";
import { Container } from "@/components/ui";
import { LINKS } from "@/lib";

const Footer: Component = () => {
	const year = new Date().getFullYear();
	return (
		<footer class="border-t border-border-subtle py-8 text-center text-sm text-text-muted">
			<Container>
				<p>© {year} Portfolio. Built with Solid + Vite.</p>
				<div class="mt-2 flex justify-center gap-4">
					<a
						href={LINKS.github}
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-accent transition-colors"
					>
						GitHub
					</a>
					<a
						href={LINKS.linkedin}
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-accent transition-colors"
					>
						LinkedIn
					</a>
				</div>
			</Container>
		</footer>
	);
};

export default Footer;
