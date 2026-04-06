import type { Component } from "solid-js";
import { Button } from "@/components/ui";
import { CONTENT, SITE } from "@/lib";

const Hero: Component = () => {
	return (
		<div class="py-20 md:py-28">
			<h1 class="text-4xl font-bold text-text md:text-5xl lg:text-6xl">
				{SITE.name}
			</h1>
			<p class="mt-4 text-xl text-text-muted">{SITE.tagline}</p>
			<p class="mt-2 text-text-subtle max-w-lg">{SITE.description}</p>
			<div class="mt-8 flex flex-wrap gap-4">
				<Button variant="primary">{CONTENT.hero.primaryCta}</Button>
				<Button variant="secondary">{CONTENT.hero.secondaryCta}</Button>
			</div>
		</div>
	);
};

export default Hero;
