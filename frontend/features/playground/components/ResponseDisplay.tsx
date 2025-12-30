import React from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Clock, Cpu, Hash } from "lucide-react";
import type { ExperimentRun } from "@/lib/types";

interface ResponseDisplayProps {
	run: ExperimentRun | null;
	isLoading: boolean;
}

export function ResponseDisplay({ run, isLoading }: ResponseDisplayProps) {
	if (isLoading) {
		return (
			<Card className='min-h-[300px] flex items-center justify-center bg-slate-50/50 border-dashed animate-pulse'>
				<div className='text-center space-y-3'>
					<SparklesIcon className='h-8 w-8 text-teal-200 mx-auto' />
					<p className='text-slate-400 text-sm font-medium'>
						Model is thinking...
					</p>
				</div>
			</Card>
		);
	}

	if (!run) {
		return (
			<Card className='min-h-[300px] flex items-center justify-center bg-slate-50/30 border-dashed text-slate-400'>
				<p className='text-sm italic'>
					Run an experiment to see the output here.
				</p>
			</Card>
		);
	}

	return (
		<div className='space-y-4'>
			<Card className='border-teal-100 shadow-md'>
				<div className='flex items-center justify-between mb-4'>
					<Badge variant='success'>Completed</Badge>
					<div className='flex items-center space-x-4 text-[11px] text-muted'>
						<span className='flex items-center'>
							<Clock className='h-3 w-3 mr-1' /> {run.latency || "240"}ms
						</span>
						<span className='flex items-center'>
							<Hash className='h-3 w-3 mr-1' /> {run.config.maxTokens} tokens
						</span>
						<span className='flex items-center'>
							<Cpu className='h-3 w-3 mr-1' /> GPT-4o
						</span>
					</div>
				</div>

				<div className='prose prose-sm max-w-none text-slate-800 leading-relaxed bg-slate-50/50 rounded-lg p-4 font-sans whitespace-pre-wrap'>
					{run.response}
				</div>
			</Card>
		</div>
	);
}

function SparklesIcon({ className }: { className?: string }) {
	return (
		<svg
			className={className}
			xmlns='http://www.w3.org/2000/svg'
			width='24'
			height='24'
			viewBox='0 0 24 24'
			fill='none'
			stroke='currentColor'
			strokeWidth='2'
			strokeLinecap='round'
			strokeLinejoin='round'
		>
			<path d='m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z' />
			<path d='M5 3v4' />
			<path d='M19 17v4' />
			<path d='M3 5h4' />
			<path d='M17 19h4' />
		</svg>
	);
}
