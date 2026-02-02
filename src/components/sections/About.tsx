import type { Component } from "solid-js";

const About: Component = () => {
	return (
		<div class="prose prose-invert max-w-none text-text-muted">
			<p class="mb-4">
				I'm a frontend engineer focused on building pixel-perfect, intuitive
				user interfaces. I enjoy working at the intersection of design and
				engineering, where great user experience meets robust, clean, and
				scalable code.
			</p>
			<p class="mb-4">
				Currently, I work on the component library team to help maintain and
				evolve our design system. In this role, I lead accessibility efforts
				across components, tooling, and patterns, partnering closely with
				designers and engineers to ensure accessibility is part of our core
				architecture.
			</p>
			<p>
				Previously, I've worked across a wide range of environments, from
				product studios to startups and large tech companies. Outside of work,
				you can usually find me building side projects or exploring the
				outdoors.
			</p>
		</div>
	);
};

export default About;
