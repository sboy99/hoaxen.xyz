import type { Component } from "solid-js";
import { cn } from "@/lib";

type Article = {
	year: string;
	title: string;
	href: string;
};

const articles: Article[] = [
	{
		year: "2024",
		title: "5 Common Accessibility Pitfalls and How to Avoid Them",
		href: "#",
	},
	{ year: "2020", title: "Integrating Search with a Headless CMS", href: "#" },
	{
		year: "2019",
		title: "Building a Headless Mobile App CMS From Scratch",
		href: "#",
	},
];

const Writing: Component = () => {
	return (
		<div class="space-y-6">
			{articles.map((a, i) => (
				<a
					key={i}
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
