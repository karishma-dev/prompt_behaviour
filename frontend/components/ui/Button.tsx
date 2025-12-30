import React from "react";
import { cn } from "@/lib/utils/cn";
import { Loader2 } from "lucide-react";
import type { ButtonProps } from "./types";

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			variant = "primary",
			size = "md",
			isLoading,
			children,
			disabled,
			...props
		},
		ref
	) => {
		const variants = {
			primary:
				"bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm",
			secondary:
				"bg-surface text-foreground border border-border hover:bg-surface-subtle",
			outline:
				"bg-transparent border border-primary text-primary hover:bg-primary/10",
			ghost:
				"bg-transparent text-muted hover:text-foreground hover:bg-surface-subtle",
			danger: "bg-error text-white hover:bg-error/90 shadow-sm",
			success: "bg-success text-white hover:bg-success/90 shadow-sm",
		};

		const sizes = {
			sm: "h-8 px-3 text-xs",
			md: "h-10 px-4 text-sm",
			lg: "h-12 px-6 text-base font-medium",
		};

		return (
			<button
				ref={ref}
				className={cn(
					"inline-flex items-center justify-center rounded-radius-custom transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
					variants[variant],
					sizes[size],
					className
				)}
				disabled={isLoading || disabled}
				{...props}
			>
				{isLoading && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
				{!isLoading && children}
			</button>
		);
	}
);

Button.displayName = "Button";
