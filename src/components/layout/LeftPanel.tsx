import type { Component } from "solid-js";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "@/components/icons";
import { CONTENT, cn, LINKS, SITE } from "@/lib";

const socialIcons = {
	github: GitHubIcon,
	linkedin: LinkedInIcon,
	twitter: TwitterIcon,
} as const;

type SocialNetwork = keyof typeof socialIcons;

const LeftPanel: Component = () => {
	return (
		<aside
			class={cn(
				"flex h-full flex-col justify-between px-[var(--safe-area-content-x)] py-[var(--safe-area-content-y)]",
				"lg:px-[var(--left-panel-padding-x)] lg:py-[var(--left-panel-padding-y)]",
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
					{CONTENT.navigation.map((link) => (
						<a
							href={`#${link.id}`}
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
				{CONTENT.social.map((link) => {
					const network = link.network as SocialNetwork;
					const Icon = socialIcons[network];
					const href = LINKS[network];
					return (
						<a
							href={href}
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
