import type { Component } from "solid-js";
import { CONTENT, cn } from "@/lib";

const Writing: Component = () => {
	return (
		<div class="space-y-6">
			{CONTENT.writing.articles.map((a) => (
				<a
					href={a.href}
					class={cn(
						"group flex items-baseline gap-4 text-text-muted hover:text-accent transition-colors",
					)}
				>
					<span class="text-sm text-text-subtle tabular-nums">{a.year}</span>
					<span class="font-medium text-text group-hover:text-accent transition-colors">
						{a.title}
					</span>
				</a>
			))}
		</div>
	);
};

export default Writing;
