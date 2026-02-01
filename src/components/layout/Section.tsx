import type { Component, JSX } from "solid-js";
import { Container } from "@/components/ui";
import { cn } from "@/lib";

type SectionProps = JSX.HTMLAttributes<HTMLElement> & {
	id?: string;
	title?: string;
	class?: string;
};

const Section: Component<SectionProps> = (props) => {
	const { id, title, class: className, children, ...rest } = props;
	return (
		<section id={id} class={cn("py-16 md:py-24", className)} {...rest}>
			<Container>
				{title && (
					<h2 class="mb-10 text-2xl font-bold text-zinc-900 md:text-3xl">
						{title}
					</h2>
				)}
				{children}
			</Container>
		</section>
	);
};

export default Section;
