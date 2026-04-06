import type { Component } from "solid-js";
import {
	About,
	Experience,
	LeftPanel,
	Projects,
	Section,
	Writing,
} from "@/components";
import { CONTENT } from "@/lib";

const sectionComponents = {
	about: About,
	experience: Experience,
	projects: Projects,
	writing: Writing,
} as const;

type SectionId = keyof typeof sectionComponents;

const Home: Component = () => {
	return (
		<>
			<LeftPanel />
			<main
				class="min-h-screen border-border-subtle px-[var(--safe-area-content-x)] py-6 lg:py-[var(--safe-area-content-y)] lg:ml-[var(--left-panel-width)] lg:h-screen lg:overflow-y-auto lg:border-l lg:border-dashed scroll-smooth"
				id="main-content"
			>
				{CONTENT.sections.map((section) => {
					const id = section.id as SectionId;
					const Comp = sectionComponents[id];
					return (
						<Section
							id={section.id}
							title={section.title}
							class={section.alignTopOnDesktop ? "lg:!pt-6" : undefined}
						>
							<Comp />
						</Section>
					);
				})}
			</main>
		</>
	);
};

export default Home;
