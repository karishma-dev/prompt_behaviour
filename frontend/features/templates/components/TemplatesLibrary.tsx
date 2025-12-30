import React from "react";
import { TemplateCard } from "./TemplateCard";
import { Button } from "@/components/ui/Button";
import { Plus, Layout } from "lucide-react";
import type { PromptTemplate } from "../hooks/useTemplates";

interface TemplatesLibraryProps {
	templates: PromptTemplate[];
	onDelete: (id: number) => void;
	onLoad: (template: PromptTemplate) => void;
	onSave: () => void;
}

export function TemplatesLibrary({
	templates,
	onDelete,
	onLoad,
	onSave,
}: TemplatesLibraryProps) {
	return (
		<div className='space-y-6'>
			<div className='flex items-center justify-between bg-slate-50/50 p-4 rounded-xl border border-slate-100'>
				<div className='flex items-center space-x-3'>
					<div className='h-10 w-10 rounded-lg bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/20'>
						<Layout className='h-5 w-5 text-white' />
					</div>
					<div>
						<h4 className='text-sm font-bold text-slate-900'>
							Experiments Library
						</h4>
						<p className='text-[11px] text-muted'>
							Save and reuse your best configurations.
						</p>
					</div>
				</div>
				<Button size='sm' onClick={onSave} className='h-9'>
					<Plus className='mr-1.5 h-4 w-4' />
					Save Current
				</Button>
			</div>

			{templates.length === 0 ? (
				<div className='flex flex-col items-center justify-center py-20 px-4 text-center rounded-radius-custom border border-dashed border-slate-200 bg-slate-50/30'>
					<p className='text-sm font-medium text-slate-400'>
						Your library is empty.
					</p>
					<p className='text-xs text-slate-400 mt-1 max-w-[220px]'>
						Save your system prompt and model settings as a template to reuse
						them later.
					</p>
				</div>
			) : (
				<div className='grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
					{templates.map((template) => (
						<TemplateCard
							key={template.id}
							template={template}
							onDelete={() => onDelete(template.id)}
							onLoad={() => onLoad(template)}
						/>
					))}
				</div>
			)}
		</div>
	);
}
