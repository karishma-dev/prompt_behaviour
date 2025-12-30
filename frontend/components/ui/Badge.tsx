import React from "react";
import { cn } from "@/lib/utils/cn";

interface BadgeProps {
	children: React.ReactNode;
	variant?:
		| "default"
		| "secondary"
		| "outline"
		| "success"
		| "warning"
		| "error";
	className?: string;
}

export function Badge({
	children,
	variant = "default",
	className,
}: BadgeProps) {
	const variants = {
		default: "bg-primary text-primary-foreground",
		secondary: "bg-slate-100 text-slate-800",
		outline: "border border-border text-slate-600",
		success: "bg-success/10 text-success border border-success/20",
		warning: "bg-accent/10 text-accent border border-accent/20",
		error: "bg-error/10 text-error border border-error/20",
	};

	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
				variants[variant],
				className
			)}
		>
			{children}
		</span>
	);
}
