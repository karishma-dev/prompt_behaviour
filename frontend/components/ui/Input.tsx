import React from "react";
import { cn } from "@/lib/utils/cn";
import type { InputProps } from "./types";

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ className, label, error, type, ...props }, ref) => {
		return (
			<div className='w-full space-y-1.5'>
				{label && (
					<label className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-700'>
						{label}
					</label>
				)}
				<input
					type={type}
					className={cn(
						"flex h-10 w-full rounded-radius-custom border border-input bg-surface px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200",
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

Input.displayName = "Input";
