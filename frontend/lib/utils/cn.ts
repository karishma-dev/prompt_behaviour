import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges class names using clsx and tailwind-merge to handle conditional classes
 * and avoid Tailwind class conflicts.
 */
export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}
