import React from "react";
import { cn } from "@/lib/utils/cn";
import type { TextareaProps } from "./types";

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
	({ className, label, error, ...props }, ref) => {
		return (
			<div className='w-full space-y-1.5'>
				{label && (
					<label className='text-sm font-medium leading-none text-slate-700'>
						{label}
					</label>
				)}
				<textarea
					className={cn(
						"flex min-h-[80px] w-full rounded-radius-custom border border-input bg-surface px-3 py-2 text-sm ring-offset-background placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200",
						error
							? "border-error focus-visible:ring-error"
							: "hover:border-slate-300",
						className
					)}
					ref={ref}
					{...props}
				/>
				{error && <p className='text-xs font-medium text-error'>{error}</p>}
			</div>
		);
	}
);

Textarea.displayName = "Textarea";
