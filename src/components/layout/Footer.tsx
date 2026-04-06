import type { Component } from "solid-js";
import { Container } from "@/components/ui";
import { CONTENT, LINKS } from "@/lib";

const Footer: Component = () => {
	const year = new Date().getFullYear();
	return (
		<footer class="border-t border-border-subtle py-8 text-center text-sm text-text-muted">
			<Container>
				<p>
					© {year} {CONTENT.footer.copyrightName}. {CONTENT.footer.credit}
				</p>
				<div class="mt-2 flex justify-center gap-4">
					{CONTENT.footer.links.map((link) => (
						<a
							href={LINKS[link.network as keyof typeof LINKS]}
							target="_blank"
							rel="noopener noreferrer"
							class="hover:text-accent transition-colors"
						>
							{link.label}
						</a>
					))}
				</div>
			</Container>
		</footer>
	);
};

export default Footer;
