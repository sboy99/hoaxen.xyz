import type { Component } from "solid-js";
import { CONTENT, cn } from "@/lib";

const Experience: Component = () => {
	return (
		<div class="space-y-12">
			{CONTENT.experience.jobs.map((job) => (
				<div class="relative flex flex-col md:flex-row gap-2 md:gap-6">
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
