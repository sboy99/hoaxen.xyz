import type { Component } from "solid-js";

const TwitterIcon: Component<{ class?: string }> = (props) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		role="img"
		aria-hidden="true"
		class={props.class}
	>
		<title>Twitter</title>
		<path d="M4 4l16 16M20 4L4 20" />
	</svg>
);

export default TwitterIcon;
