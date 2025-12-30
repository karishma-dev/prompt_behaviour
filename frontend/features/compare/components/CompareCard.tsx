import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { X, Clock, Zap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { ExperimentRun } from "@/lib/types";

interface CompareCardProps {
	run: ExperimentRun;
	onRemove: () => void;
}

export function CompareCard({ run, onRemove }: CompareCardProps) {
	return (
		<Card className='flex flex-col h-full border-slate-200 hover:border-teal-200 transition-all duration-300'>
			<div className='flex items-center justify-between mb-3'>
				<div className='flex flex-wrap gap-1.5'>
					<Badge variant='outline' className='text-[10px] font-bold'>
						T={run.config.temperature}
					</Badge>
					<Badge variant='outline' className='text-[10px] font-bold'>
						P={run.config.topP}
					</Badge>
					<Badge
						variant='secondary'
						className='text-[10px] font-bold capitalize'
					>
						{run.config.mode.replace("-", " ")}
					</Badge>
				</div>
				<Button
					variant='ghost'
					size='sm'
					onClick={onRemove}
					className='h-6 w-6 p-0 text-slate-400 hover:text-error'
				>
					<X className='h-3.5 w-3.5' />
				</Button>
			</div>

			<div className='flex-1 space-y-3'>
				<div className='p-3 bg-slate-50 rounded-md border border-slate-100 min-h-[150px]'>
					<p className='text-xs text-slate-700 leading-relaxed whitespace-pre-wrap'>
						{run.response}
					</p>
				</div>

				<div className='flex items-center justify-between text-[10px] text-muted-foreground pt-2 border-t border-slate-100'>
					<span className='flex items-center'>
						<Zap className='h-2.5 w-2.5 mr-1' /> {run.latency}ms
					</span>
					<span className='flex items-center'>
						<Clock className='h-2.5 w-2.5 mr-1' />{" "}
						{new Date(run.timestamp).toLocaleTimeString([], {
							hour: "2-digit",
							minute: "2-digit",
						})}
					</span>
				</div>
			</div>
		</Card>
	);
}
