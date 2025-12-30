import React from "react";
import { Tabs } from "@/components/ui/Tabs";
import type { PromptMode } from "@/lib/types";

interface ModeToggleProps {
	value: PromptMode;
	onChange: (value: PromptMode) => void;
}

export function ModeToggle({ value, onChange }: ModeToggleProps) {
	return (
		<div className='flex flex-col space-y-2'>
			<label className='text-xs font-bold uppercase tracking-widest text-slate-400'>
				Experiment Mode
			</label>
			<Tabs
				value={value}
				onValueChange={(val) => onChange(val as PromptMode)}
				items={[
					{ label: "Zero-shot", value: "zero-shot" },
					{ label: "Few-shot", value: "few-shot" },
				]}
				className='w-[240px]'
			/>
		</div>
	);
}
