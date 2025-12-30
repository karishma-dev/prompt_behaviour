import React from "react";
import { cn } from "@/lib/utils/cn";

interface ParameterSliderProps {
	label: string;
	value: number;
	min: number;
	max: number;
	step: number;
	onChange: (value: number) => void;
	description?: string;
	className?: string;
}

export function ParameterSlider({
	label,
	value,
	min,
	max,
	step,
	onChange,
	description,
	className,
}: ParameterSliderProps) {
	return (
		<div className={cn("space-y-3", className)}>
			<div className='flex items-center justify-between'>
				<div className='space-y-0.5'>
					<label className='text-sm font-semibold text-slate-900'>
						{label}
					</label>
					{description && (
						<p className='text-[11px] text-muted leading-tight'>
							{description}
						</p>
					)}
				</div>
				<span className='min-w-[40px] rounded-md bg-slate-100 px-2 py-1 text-center text-xs font-bold tabular-nums text-teal-700 border border-slate-200'>
					{value}
				</span>
			</div>
			<input
				type='range'
				min={min}
				max={max}
				step={step}
				value={value}
				onChange={(e) => onChange(parseFloat(e.target.value))}
				className='h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all'
			/>
		</div>
	);
}
