import type { Component } from "solid-js";
import { CONTENT } from "@/lib";

const About: Component = () => {
	return (
		<div class="prose prose-invert max-w-none text-text-muted">
			{CONTENT.about.paragraphs.map((text, i) => (
				<p class={i < CONTENT.about.paragraphs.length - 1 ? "mb-4" : ""}>
					{text}
				</p>
			))}
		</div>
	);
};

export default About;
