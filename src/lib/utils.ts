/**
 * Pure utility functions. No side effects, easy to test.
 * Use for formatting, class names, and small helpers.
 */

/**
 * Merge class names, filtering falsy values. Useful with Tailwind.
 */
export function cn(...classes: (string | undefined | false)[]): string {
	return classes.filter(Boolean).join(" ");
}
