import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Clock, Trash2, ExternalLink } from "lucide-react";
import type { ExperimentRun } from "@/lib/types";

interface LogEntryProps {
	run: ExperimentRun;
	onDelete: () => void;
	onSelect: () => void;
}

export function LogEntry({ run, onDelete, onSelect }: LogEntryProps) {
	return (
		<div
			className='group flex items-center justify-between p-3 rounded-lg border border-border bg-white hover:border-teal-200 hover:shadow-sm transition-all duration-200 cursor-pointer'
			onClick={onSelect}
		>
			<div className='flex flex-col space-y-1 overflow-hidden'>
				<div className='flex items-center space-x-2'>
					<Badge variant='outline' className='text-[10px] tabular-nums'>
						{new Date(run.timestamp).toLocaleTimeString([], {
							hour: "2-digit",
							minute: "2-digit",
						})}
					</Badge>
					<span className='text-xs font-bold text-slate-700 truncate'>
						{run.config.userPrompt.slice(0, 40)}...
					</span>
				</div>
				<div className='flex items-center space-x-3 text-[10px] text-muted'>
					<span className='flex items-center'>
						<Clock className='h-2.5 w-2.5 mr-1' /> {run.latency}ms
					</span>
					<span className='capitalize'>{run.config.mode}</span>
				</div>
			</div>

			<div className='flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity'>
				<button
					onClick={(e) => {
						e.stopPropagation();
						onDelete();
					}}
					className='p-1.5 text-slate-400 hover:text-error rounded-md hover:bg-error/5'
				>
					<Trash2 className='h-3.5 w-3.5' />
				</button>
			</div>
		</div>
	);
}
