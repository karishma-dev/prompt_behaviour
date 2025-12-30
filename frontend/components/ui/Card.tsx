import React from "react";
import { cn } from "@/lib/utils/cn";
import type { CardProps } from "./types";

export function Card({
	children,
	className,
	title,
	description,
	footer,
}: CardProps) {
	return (
		<div
			className={cn(
				"rounded-radius-custom border border-border bg-surface text-foreground card-shadow overflow-hidden",
				className
			)}
		>
			{(title || description) && (
				<div className='flex flex-col space-y-1.5 p-6 border-b border-border bg-surface-subtle/50'>
					{title && (
						<h3 className='text-lg font-semibold leading-none tracking-tight'>
							{title}
						</h3>
					)}
					{description && <p className='text-sm text-muted'>{description}</p>}
				</div>
			)}
			<div className={cn("p-6", !title && !description ? "" : "pt-4")}>
				{children}
			</div>
			{footer && (
				<div className='flex items-center p-6 pt-0 mt-auto border-t border-border pt-4 bg-surface-subtle/30'>
					{footer}
				</div>
			)}
		</div>
	);
}
