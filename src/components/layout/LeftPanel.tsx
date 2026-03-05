import type { Component } from "solid-js";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "@/components/icons";
import { cn, LINKS, SITE } from "@/lib";

const navLinks = [
	{ href: "#about", label: "About" },
	{ href: "#experience", label: "Experience" },
	{ href: "#projects", label: "Projects" },
	{ href: "#writing", label: "Writing" },
];

const socialLinks: {
	href: string;
	label: string;
	icon: Component<{ class?: string }>;
}[] = [
	{ href: LINKS.github, label: "GitHub", icon: GitHubIcon },
	{ href: LINKS.linkedin, label: "LinkedIn", icon: LinkedInIcon },
	{ href: LINKS.twitter, label: "Twitter", icon: TwitterIcon },
];

const LeftPanel: Component = () => {
	return (
		<aside
			class={cn(
				"flex h-full flex-col justify-between px-[var(--safe-area-content-x)] py-[var(--safe-area-content-y)]",
				"fixed left-0 top-0 z-10 h-screen w-[var(--left-panel-width)] border-r border-dashed border-border-subtle",
				"max-lg:relative max-lg:z-0 max-lg:h-auto max-lg:min-h-0 max-lg:w-full max-lg:border-r-0 max-lg:border-b max-lg:border-dashed max-lg:border-border-subtle max-lg:py-6",
			)}
			aria-label="Intro and navigation"
		>
			<div class="flex flex-col">
				<h1 class="mt-6 max-lg:mt-0 text-3xl font-bold text-text md:text-4xl lg:text-5xl">
					{SITE.name}
				</h1>
				<h2 class="mt-2 max-lg:mt-1 text-xl text-text-muted md:text-2xl">
					{SITE.tagline}
				</h2>
				<p class="mt-4 max-lg:mt-2 max-w-md text-text-muted">
					{SITE.description}
				</p>
				<nav
					class="mt-10 max-lg:mt-6 flex flex-col gap-4 max-lg:gap-2"
					aria-label="Main"
				>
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
			<nav
				class="mt-10 max-lg:mt-6 flex flex-wrap gap-4 max-lg:gap-3 max-lg:mb-4"
				aria-label="Social links"
			>
				{socialLinks.map((link) => {
					const Icon = link.icon;
					return (
						<a
							href={link.href}
							target="_blank"
							rel="noopener noreferrer"
							class="text-text-muted hover:text-accent transition-colors rounded p-1 -m-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary-bg"
							aria-label={link.label}
						>
							<Icon class="size-5" />
						</a>
					);
				})}
			</nav>
		</aside>
	);
};

export default LeftPanel;
