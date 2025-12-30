import React from "react";
import { CompareCard } from "./CompareCard";
import { Button } from "@/components/ui/Button";
import { Trash2, Columns } from "lucide-react";
import type { ExperimentRun } from "@/lib/types";

interface CompareViewProps {
	runs: ExperimentRun[];
	onRemove: (id: string) => void;
	onClear: () => void;
}

export function CompareView({ runs, onRemove, onClear }: CompareViewProps) {
	if (runs.length === 0) {
		return (
			<div className='flex flex-col items-center justify-center py-16 px-4 rounded-radius-custom border-2 border-dashed border-slate-200 bg-slate-50/20 text-center'>
				<div className='h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mb-4'>
					<Columns className='h-6 w-6 text-slate-400' />
				</div>
				<h4 className='text-sm font-semibold text-slate-900 mb-1'>
					Side-by-Side Comparison
				</h4>
				<p className='text-xs text-slate-400 max-w-[280px]'>
					Click "Add to Compare" on your results to see how different parameters
					effect the output.
				</p>
			</div>
		);
	}

	return (
		<div className='space-y-6'>
			<div className='flex items-center justify-between'>
				<div className='flex items-center space-x-2'>
					<h4 className='text-sm font-bold text-slate-900 uppercase tracking-tight'>
						Active Comparison
					</h4>
					<span className='flex items-center justify-center h-5 w-5 rounded-full bg-teal-100 text-teal-700 text-[10px] font-bold'>
						{runs.length}
					</span>
				</div>
				<Button
					variant='ghost'
					size='sm'
					onClick={onClear}
					className='h-8 text-[11px] font-bold text-slate-400 hover:text-error hover:bg-error/5'
				>
					<Trash2 className='mr-1.5 h-3.5 w-3.5' />
					Clear All
				</Button>
			</div>

			<div
				className={`grid gap-4 grid-cols-1 ${
					runs.length === 2
						? "sm:grid-cols-2"
						: runs.length === 3
						? "sm:grid-cols-2 lg:grid-cols-3"
						: runs.length === 4
						? "sm:grid-cols-2 lg:grid-cols-4"
						: ""
				}`}
			>
				{runs.map((run) => (
					<CompareCard
						key={run.id}
						run={run}
						onRemove={() => onRemove(run.id)}
					/>
				))}
			</div>
		</div>
	);
}
