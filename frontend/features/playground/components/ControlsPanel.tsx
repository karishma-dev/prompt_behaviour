import React from "react";
import { ParameterSlider } from "./ParameterSlider";
import { Card } from "@/components/ui/Card";
import type { PlaygroundConfig } from "@/lib/types";

interface ControlsPanelProps {
	config: PlaygroundConfig;
	onUpdate: (updates: Partial<PlaygroundConfig>) => void;
}

export function ControlsPanel({ config, onUpdate }: ControlsPanelProps) {
	return (
		<Card className='p-5 space-y-8 bg-surface-subtle/20 border-slate-200'>
			<div className='space-y-1'>
				<h3 className='text-sm font-bold uppercase tracking-widest text-slate-400'>
					Model Parameters
				</h3>
				<div className='h-0.5 w-8 bg-teal-500 rounded-full' />
			</div>

			<div className='space-y-8'>
				<ParameterSlider
					label='Temperature'
					description='Controls randomness: Lower is focused, higher is creative.'
					value={config.temperature}
					min={0}
					max={2}
					step={0.1}
					onChange={(val) => onUpdate({ temperature: val })}
				/>

				<ParameterSlider
					label='Top P'
					description='Nucleus sampling: Controls diversity of the output.'
					value={config.topP}
					min={0}
					max={1}
					step={0.05}
					onChange={(val) => onUpdate({ topP: val })}
				/>

				<ParameterSlider
					label='Max Tokens'
					description='Maximum length of the generated response.'
					value={config.maxTokens}
					min={1}
					max={4096}
					step={1}
					onChange={(val) => onUpdate({ maxTokens: val })}
				/>
			</div>

			<div className='pt-2'>
				<div className='rounded-radius-custom bg-amber-50 border border-amber-100 p-3 italic'>
					<p className='text-[11px] text-amber-800 leading-normal'>
						<strong>Tip:</strong> Higher temperature (1.0+) is great for
						creative writing, while lower (0.2) is better for factual queries.
					</p>
				</div>
			</div>
		</Card>
	);
}
