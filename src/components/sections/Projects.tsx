import type { Component } from "solid-js";
import { cn } from "@/lib";

type Project = {
	title: string;
	description: string;
	href: string;
	tech: string[];
};

const projects: Project[] = [
	{
		title: "Build a Spotify Connected App",
		description:
			"Video course that teaches how to build a web app with the Spotify Web API. Topics covered include REST APIs, user auth flows, Node, Express, React, and more.",
		href: "#",
		tech: ["React", "Express", "Spotify API"],
	},
	{
		title: "Portfolio Site",
		description:
			"Personal portfolio built with Solid, Vite, and Tailwind. Accessible, responsive, and fast.",
		href: "#",
		tech: ["Solid", "Vite", "Tailwind"],
	},
	{
		title: "Project Archive",
		description:
			"A collection of past work including design systems, side projects, and open source contributions.",
		href: "#",
		tech: ["Various"],
	},
];

const Projects: Component = () => {
	return (
		<div class="grid gap-6 sm:grid-cols-2">
			{projects.map((p, i) => (
				<a
					key={i}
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
							<li key={t}>{t}</li>
						))}
					</ul>
				</a>
			))}
		</div>
	);
};

export default Projects;
