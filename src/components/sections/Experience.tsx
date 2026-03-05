import type { Component } from "solid-js";
import { cn } from "@/lib";

type Job = {
	range: string;
	title: string;
	company: string;
	description: string;
	tech: string[];
};

const jobs: Job[] = [
	{
		range: "2024 — Present",
		title: "Senior Frontend Engineer",
		company: "Company",
		description:
			"Build and maintain critical components used across the product. Work closely with cross-functional teams to implement and advocate for best practices in web accessibility.",
		tech: ["JavaScript", "TypeScript", "React", "Storybook"],
	},
	{
		range: "2020 — 2024",
		title: "Lead Engineer",
		company: "Agency",
		description:
			"Build, style, and ship high-quality websites and digital experiences for a diverse array of projects. Provide leadership within the engineering department.",
		tech: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js"],
	},
	{
		range: "2018 — 2020",
		title: "Engineer",
		company: "Startup",
		description:
			"Developed and styled interactive web apps. Worked with the UI team to engineer and improve major features of customer-facing applications.",
		tech: ["JavaScript", "React", "CSS", "HTML"],
	},
];

const Experience: Component = () => {
	return (
		<div class="space-y-12">
			{jobs.map((job, i) => (
				<div key={i} class="relative flex flex-col md:flex-row gap-2 md:gap-6">
					<div class="flex flex-col md:items-end md:text-right text-sm text-text-subtle md:min-w-[7rem] shrink-0">
						<span>{job.range}</span>
					</div>
					<div class="flex-1 min-w-0 border-t md:border-t-0 md:border-l border-border-subtle pt-4 md:pt-0 md:pl-6 md:-ml-px">
						<h3 class="text-text font-semibold">
							{job.title} · {job.company}
						</h3>
						<p class="mt-2 text-text-muted text-sm leading-relaxed">
							{job.description}
						</p>
						<ul class="mt-3 flex flex-wrap gap-2">
							{job.tech.map((t) => (
								<li
									key={t}
									class={cn(
										"rounded bg-accent-dim px-2 py-0.5 text-xs text-accent",
									)}
								>
									{t}
								</li>
							))}
						</ul>
					</div>
				</div>
			))}
		</div>
	);
};

export default Experience;
