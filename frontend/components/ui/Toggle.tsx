import React from "react";
import { cn } from "@/lib/utils/cn";

interface ToggleProps {
	pressed: boolean;
	onPressedChange: (pressed: boolean) => void;
	label?: string;
	className?: string;
}

export function Toggle({
	pressed,
	onPressedChange,
	label,
	className,
}: ToggleProps) {
	return (
		<label className={cn("inline-flex items-center cursor-pointer", className)}>
			<div className='relative'>
				<input
					type='checkbox'
					className='sr-only'
					checked={pressed}
					onChange={() => onPressedChange(!pressed)}
				/>
				<div
					className={cn(
						"w-10 h-5 rounded-full transition-colors duration-200 ease-in-out",
						pressed ? "bg-primary" : "bg-slate-300"
					)}
				></div>
				<div
					className={cn(
						"absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-transform duration-200 ease-in-out",
						pressed ? "translate-x-5" : "translate-x-0"
					)}
				></div>
			</div>
			{label && (
				<span className='ml-3 text-sm font-medium text-slate-700'>{label}</span>
			)}
		</label>
	);
}
