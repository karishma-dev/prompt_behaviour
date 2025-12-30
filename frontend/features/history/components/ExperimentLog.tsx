import React from "react";
import { LogEntry } from "./LogEntry";
import { Button } from "@/components/ui/Button";
import { Trash2, History } from "lucide-react";
import type { ExperimentRun } from "@/lib/types";

interface ExperimentLogProps {
	history: ExperimentRun[];
	onDelete: (id: string) => void;
	onClear: () => void;
	onSelect: (run: ExperimentRun) => void;
}

export function ExperimentLog({
	history,
	onDelete,
	onClear,
	onSelect,
}: ExperimentLogProps) {
	if (history.length === 0) {
		return (
			<div className='flex flex-col items-center justify-center py-12 px-4 text-center'>
				<History className='h-8 w-8 text-slate-200 mb-3' />
				<p className='text-sm font-medium text-slate-400'>
					No experiments logged yet.
				</p>
				<p className='text-[11px] text-slate-400 mt-1 max-w-[180px]'>
					Your run history will appear here as you test prompts.
				</p>
			</div>
		);
	}

	return (
		<div className='space-y-4'>
			<div className='flex items-center justify-between'>
				<h4 className='text-[11px] font-bold text-slate-400 uppercase tracking-widest'>
					Recent Experiments
				</h4>
				<Button
					variant='ghost'
					size='sm'
					onClick={onClear}
					className='h-7 px-2 text-[10px] font-bold text-slate-400 hover:text-error'
				>
					Clear
				</Button>
			</div>

			<div className='space-y-2 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar'>
				{history.map((run) => (
					<LogEntry
						key={run.id}
						run={run}
						onDelete={() => onDelete(run.id)}
						onSelect={() => onSelect(run)}
					/>
				))}
			</div>
		</div>
	);
}
