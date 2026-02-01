import type { Component } from "solid-js";
import { Footer, Header, Hero } from "@/components";

const Home: Component = () => {
	return (
		<>
			<Header />
			<main>
				<Hero />
				{/* Add more sections: About, Projects, Contact */}
			</main>
			<Footer />
		</>
	);
};

export default Home;
