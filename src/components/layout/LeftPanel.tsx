import type { Component } from "solid-js";
import { cn, LINKS, SITE } from "@/lib";

const navLinks = [
	{ href: "#about", label: "About" },
	{ href: "#experience", label: "Experience" },
	{ href: "#projects", label: "Projects" },
	{ href: "#writing", label: "Writing" },
];

const socialLinks = [
	{ href: LINKS.github, label: "GitHub" },
	{ href: LINKS.linkedin, label: "LinkedIn" },
];

const LeftPanel: Component = () => {
	return (
		<aside
			class={cn(
				"flex h-full flex-col justify-between px-[var(--safe-area-content-x)] py-[var(--safe-area-content-y)]",
				"fixed left-0 top-0 z-10 h-screen w-[var(--left-panel-width)]",
				"max-lg:relative max-lg:z-0 max-lg:h-auto max-lg:min-h-[50vh] max-lg:w-full",
			)}
			aria-label="Intro and navigation"
		>
			<div class="flex flex-col">
				<h1 class="mt-6 text-3xl font-bold text-text md:text-4xl lg:text-5xl">
					{SITE.name}
				</h1>
				<h2 class="mt-2 text-xl text-text-muted md:text-2xl">{SITE.tagline}</h2>
				<p class="mt-4 max-w-md text-text-muted">{SITE.description}</p>
				<nav class="mt-10 flex flex-col gap-4" aria-label="Main">
					{navLinks.map((link) => (
						<a
							href={link.href}
							class="text-text-muted hover:text-accent transition-colors w-fit"
						>
							{link.label}
						</a>
					))}
				</nav>
			</div>
			<div class="mt-10 flex flex-col gap-4 max-lg:mb-8">
				{socialLinks.map((link) => (
					<a
						href={link.href}
						target="_blank"
						rel="noopener noreferrer"
						class="text-text-muted hover:text-accent transition-colors w-fit"
					>
						{link.label}
					</a>
				))}
			</div>
		</aside>
	);
};

export default LeftPanel;
