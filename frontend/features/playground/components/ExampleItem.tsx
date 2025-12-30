import React from "react";
import { Button } from "@/components/ui/Button";
import { Trash2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

interface ExampleItemProps {
	input: string;
	output: string;
	onUpdate: (updates: { input?: string; output?: string }) => void;
	onRemove: () => void;
	index: number;
}

export function ExampleItem({
	input,
	output,
	onUpdate,
	onRemove,
	index,
}: ExampleItemProps) {
	return (
		<div className='group relative space-y-3 rounded-radius-custom border border-border p-4 bg-surface-subtle/30 hover:border-slate-300 transition-all duration-200'>
			<div className='flex items-center justify-between'>
				<span className='text-xs font-semibold text-teal-600 uppercase tracking-wider'>
					Example #{index + 1}
				</span>
				<Button
					variant='ghost'
					size='sm'
					onClick={onRemove}
					className='h-7 w-7 p-0 text-slate-400 hover:text-error hover:bg-error/5 opacity-0 group-hover:opacity-100 transition-opacity'
				>
					<Trash2 className='h-4 w-4' />
				</Button>
			</div>

			<div className='grid gap-3 sm:grid-cols-2'>
				<div className='space-y-1'>
					<label className='text-[10px] font-bold text-slate-400 uppercase'>
						Input
					</label>
					<Textarea
						placeholder='User input example...'
						value={input}
						onChange={(e) => onUpdate({ input: e.target.value })}
						className='min-h-[80px] text-xs resize-none'
					/>
				</div>
				<div className='space-y-1'>
					<label className='text-[10px] font-bold text-slate-400 uppercase'>
						Expected Output
					</label>
					<Textarea
						placeholder='Model response example...'
						value={output}
						onChange={(e) => onUpdate({ output: e.target.value })}
						className='min-h-[80px] text-xs resize-none'
					/>
				</div>
			</div>
		</div>
	);
}
