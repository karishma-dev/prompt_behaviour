import React from "react";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { ExampleItem } from "./ExampleItem";
import type { FewShotExample } from "@/lib/types";

interface ExamplesEditorProps {
	examples: FewShotExample[];
	onAdd: () => void;
	onRemove: (id: string) => void;
	onUpdate: (id: string, updates: Partial<FewShotExample>) => void;
}

export function ExamplesEditor({
	examples,
	onAdd,
	onRemove,
	onUpdate,
}: ExamplesEditorProps) {
	return (
		<div className='space-y-4'>
			<div className='flex items-center justify-between'>
				<h4 className='text-sm font-semibold text-slate-900'>
					Few-shot Examples
				</h4>
				<Button
					variant='secondary'
					size='sm'
					onClick={onAdd}
					className='h-8 text-[11px] font-bold uppercase tracking-wider bg-teal-50 text-teal-700 border-teal-100 hover:bg-teal-100'
				>
					<Plus className='mr-1.5 h-3.5 w-3.5' />
					Add Example
				</Button>
			</div>

			{examples.length === 0 ? (
				<div className='flex flex-col items-center justify-center py-8 px-4 rounded-radius-custom border border-dashed border-slate-200 bg-slate-50/50 text-center'>
					<p className='text-sm text-muted mb-2'>No examples added yet.</p>
					<p className='text-xs text-slate-400 max-w-[250px]'>
						Few-shot prompting helps the model understand complex patterns by
						providing examples.
					</p>
				</div>
			) : (
				<div className='space-y-3'>
					{examples.map((example, index) => (
						<ExampleItem
							key={example.id}
							index={index}
							input={example.input}
							output={example.output}
							onRemove={() => onRemove(example.id)}
							onUpdate={(updates) => onUpdate(example.id, updates)}
						/>
					))}
				</div>
			)}
		</div>
	);
}
