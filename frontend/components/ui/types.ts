import type { ReactNode } from "react";

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?:
		| "primary"
		| "secondary"
		| "outline"
		| "ghost"
		| "danger"
		| "success";
	size?: "sm" | "md" | "lg";
	isLoading?: boolean;
}

export interface InputProps
	extends React.InputHTMLAttributes<HTMLInputElement> {
	label?: string;
	error?: string;
}

export interface TextareaProps
	extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
	label?: string;
	error?: string;
}

export interface CardProps {
	children: ReactNode;
	className?: string;
	title?: string;
	description?: string;
	footer?: ReactNode;
}
