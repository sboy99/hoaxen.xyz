import type { Component } from "solid-js";
import { Container } from "@/components/ui";
import { LINKS } from "@/lib";

const Footer: Component = () => {
	const year = new Date().getFullYear();
	return (
		<footer class="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500">
			<Container>
				<p>© {year} Portfolio. Built with Solid + Vite.</p>
				<div class="mt-2 flex justify-center gap-4">
					<a
						href={LINKS.github}
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-green-700"
					>
						GitHub
					</a>
					<a
						href={LINKS.linkedin}
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-green-700"
					>
						LinkedIn
					</a>
				</div>
			</Container>
		</footer>
	);
};

export default Footer;
