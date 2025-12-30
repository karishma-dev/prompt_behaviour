import React from "react";
import { Textarea } from "@/components/ui/Textarea";

interface UserPromptFieldProps {
	value: string;
	onChange: (value: string) => void;
}

export function UserPromptField({ value, onChange }: UserPromptFieldProps) {
	return (
		<div className='space-y-2'>
			<Textarea
				label='User Prompt'
				placeholder='Enter the query or instruction for the AI...'
				value={value}
				onChange={(e) => onChange(e.target.value)}
				className='min-h-[150px]'
			/>
			<p className='text-[11px] text-muted leading-relaxed'>
				The user prompt is the specific request or data you want the AI to
				process.
			</p>
		</div>
	);
}
