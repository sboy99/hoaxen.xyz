/**
 * App-wide constants: site metadata, links, and config.
 * Single source of truth for reusable values.
 */

export const SITE = {
	name: "Portfolio",
	tagline: "Developer & creator",
	description: "Personal portfolio and projects",
} as const;

export const LINKS = {
	github: "https://github.com",
	linkedin: "https://linkedin.com",
	twitter: "https://twitter.com",
	email: "mailto:hello@example.com",
} as const;
