import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Trash2, Copy, Play } from "lucide-react";
import type { PromptTemplate } from "../hooks/useTemplates";

interface TemplateCardProps {
	template: PromptTemplate;
	onDelete: () => void;
	onLoad: () => void;
}

export function TemplateCard({
	template,
	onDelete,
	onLoad,
}: TemplateCardProps) {
	return (
		<div className='group flex flex-col p-4 rounded-radius-custom border border-border bg-white hover:border-teal-300 hover:shadow-md transition-all duration-300'>
			<div className='flex items-start justify-between mb-2'>
				<div className='space-y-0.5'>
					<h5 className='text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors'>
						{template.name}
					</h5>
					{template.description && (
						<p className='text-[11px] text-muted line-clamp-1'>
							{template.description}
						</p>
					)}
				</div>
				<button
					onClick={(e) => {
						e.stopPropagation();
						onDelete();
					}}
					className='p-1 text-slate-300 hover:text-error rounded-md hover:bg-error/5 opacity-0 group-hover:opacity-100 transition-opacity'
				>
					<Trash2 className='h-3.5 w-3.5' />
				</button>
			</div>

			<div className='flex flex-wrap gap-1.5 mb-4'>
				<Badge
					variant='secondary'
					className='text-[9px] uppercase tracking-tighter'
				>
					{template.config.mode}
				</Badge>
				<Badge variant='outline' className='text-[9px]'>
					T={template.config.temperature}
				</Badge>
			</div>

			<div className='mt-auto pt-3 flex items-center space-x-2'>
				<button
					onClick={onLoad}
					className='flex-1 inline-flex items-center justify-center rounded-md bg-teal-50 px-2.5 py-1.5 text-[11px] font-bold text-teal-700 hover:bg-teal-100 transition-colors'
				>
					<Play className='mr-1.5 h-3 w-3' />
					Load Template
				</button>
			</div>
		</div>
	);
}
