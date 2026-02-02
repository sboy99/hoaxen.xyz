import type { Component } from "solid-js";
import { createSignal, onCleanup, onMount } from "solid-js";

/**
 * Gradient circle that follows the cursor (Brittany Chiang–style focus effect).
 * Renders a fixed overlay with pointer-events: none so it doesn’t block clicks.
 */
const CursorFocus: Component = () => {
	const [pos, setPos] = createSignal<{ x: number; y: number } | null>(null);

	onMount(() => {
		const prefersReducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (prefersReducedMotion) return;

		const handleMove = (e: MouseEvent) => {
			setPos({ x: e.clientX, y: e.clientY });
		};

		window.addEventListener("mousemove", handleMove, { passive: true });
		onCleanup(() => window.removeEventListener("mousemove", handleMove));
	});

	const position = () => pos();

	return (
		<div
			aria-hidden
			class="pointer-events-none fixed inset-0 z-[9999]"
			style={{
				background: position()
					? `radial-gradient(
						circle 40vmax at ${position()!.x}px ${position()!.y}px,
						rgba(100, 149, 237, 0.08) 0%,
						rgba(100, 149, 237, 0.04) 40%,
						transparent 70%
					)`
					: "none",
			}}
		/>
	);
};

export default CursorFocus;
