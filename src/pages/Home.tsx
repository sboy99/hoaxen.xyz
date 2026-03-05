import type { Component } from "solid-js";
import {
	About,
	Experience,
	LeftPanel,
	Projects,
	Section,
	Writing,
} from "@/components";

const Home: Component = () => {
	return (
		<>
			<LeftPanel />
			<main
				class="min-h-screen border-border-subtle px-[var(--safe-area-content-x)] py-[var(--safe-area-content-y)] lg:ml-[var(--left-panel-width)] lg:h-screen lg:overflow-y-auto lg:border-l lg:border-dashed"
				id="main-content"
			>
				<Section id="about" title="About">
					<About />
				</Section>
				<Section id="experience" title="Experience">
					<Experience />
				</Section>
				<Section id="projects" title="Projects">
					<Projects />
				</Section>
				<Section id="writing" title="Writing">
					<Writing />
				</Section>
			</main>
		</>
	);
};

export default Home;
