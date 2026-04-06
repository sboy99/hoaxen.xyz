import type { Component } from "solid-js";
import { CONTENT, cn } from "@/lib";

const Projects: Component = () => {
	return (
		<div class="grid gap-6 sm:grid-cols-2">
			{CONTENT.projects.items.map((p) => (
				<a
					href={p.href}
					class={cn(
						"group block rounded-lg border border-border-subtle p-5 transition-colors",
						"hover:border-accent/30 hover:bg-accent-dim/30",
					)}
				>
					<h3 class="font-semibold text-text group-hover:text-accent transition-colors">
						{p.title}
					</h3>
					<p class="mt-2 text-sm text-text-muted">{p.description}</p>
					<ul class="mt-3 flex flex-wrap gap-2 text-xs text-text-subtle">
						{p.tech.map((t) => (
							<li>{t}</li>
						))}
					</ul>
				</a>
			))}
		</div>
	);
};

export default Projects;
