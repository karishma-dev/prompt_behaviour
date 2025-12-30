import React from "react";
import { Textarea } from "@/components/ui/Textarea";

interface SystemPromptFieldProps {
	value: string;
	onChange: (value: string) => void;
}

export function SystemPromptField({ value, onChange }: SystemPromptFieldProps) {
	return (
		<div className='space-y-2'>
			<Textarea
				label='System Prompt'
				placeholder="Define the model's persona and instructions..."
				value={value}
				onChange={(e) => onChange(e.target.value)}
				className='min-h-[120px] font-mono text-xs tabular-nums'
			/>
			<p className='text-[11px] text-muted leading-relaxed'>
				The system prompt sets the context and behavior for the AI model.
			</p>
		</div>
	);
}
