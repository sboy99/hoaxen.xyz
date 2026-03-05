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
		<section
			id={id}
			class={cn(
				"-mx-[var(--safe-area-content-x)] border-b border-dashed border-border-subtle px-[var(--safe-area-content-x)] py-10 md:py-24",
				className,
			)}
			{...rest}
		>
			<Container class="!px-0">
				{title && (
					<h2 class="mb-6 md:mb-10 text-2xl font-bold text-text md:text-3xl">
						{title}
					</h2>
				)}
				{children}
			</Container>
		</section>
	);
};

export default Section;
