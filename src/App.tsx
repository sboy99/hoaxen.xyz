import type { Component } from "solid-js";
import { CursorFocus } from "@/components";
import { Home } from "@/pages";

const App: Component = () => {
	return (
		<>
			<CursorFocus />
			<Home />
		</>
	);
};

export default App;
