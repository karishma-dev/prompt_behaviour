import React from "react";
import { SystemPromptField } from "./SystemPromptField";
import { UserPromptField } from "./UserPromptField";
import { ExamplesEditor } from "./ExamplesEditor";
import { ModeToggle } from "./ModeToggle";
import { Card } from "@/components/ui/Card";
import type { PlaygroundConfig, FewShotExample } from "@/lib/types";

interface PlaygroundEditorProps {
	config: PlaygroundConfig;
	onUpdate: (updates: Partial<PlaygroundConfig>) => void;
	onAddExample: () => void;
	onRemoveExample: (id: string) => void;
	onUpdateExample: (id: string, updates: Partial<FewShotExample>) => void;
}

export function PlaygroundEditor({
	config,
	onUpdate,
	onAddExample,
	onRemoveExample,
	onUpdateExample,
}: PlaygroundEditorProps) {
	return (
		<div className='space-y-6'>
			<div className='flex items-center justify-between bg-white px-1 py-1'>
				<ModeToggle
					value={config.mode}
					onChange={(mode) => onUpdate({ mode })}
				/>
			</div>

			<div className='grid gap-6'>
				<Card className='hover:border-teal-100 transition-colors'>
					<SystemPromptField
						value={config.systemPrompt}
						onChange={(val) => onUpdate({ systemPrompt: val })}
					/>
				</Card>

				<Card className='hover:border-teal-100 transition-colors'>
					<UserPromptField
						value={config.userPrompt}
						onChange={(val) => onUpdate({ userPrompt: val })}
					/>
				</Card>

				{config.mode === "few-shot" && (
					<Card className='bg-slate-50/30 border-dashed'>
						<ExamplesEditor
							examples={config.examples}
							onAdd={onAddExample}
							onRemove={onRemoveExample}
							onUpdate={onUpdateExample}
						/>
					</Card>
				)}
			</div>
		</div>
	);
}
