"use client";

import React, { useState } from "react";
import { PlaygroundEditor } from "./PlaygroundEditor";
import { ControlsPanel } from "./ControlsPanel";
import { ResponseDisplay } from "./ResponseDisplay";
import { RunButton } from "./RunButton";
import { CompareView } from "@/features/compare/components/CompareView";
import { ExperimentLog } from "@/features/history/components/ExperimentLog";
import { TemplatesLibrary } from "@/features/templates/components/TemplatesLibrary";
import { usePlayground } from "@/features/playground/hooks/usePlayground";
import { useRunPrompt } from "@/features/playground/hooks/useRunPrompt";
import { useCompare } from "@/features/compare/hooks/useCompare";
import { useHistory } from "@/features/history/hooks/useHistory";
import { useTemplates } from "@/features/templates/hooks/useTemplates";
import { Tabs } from "@/components/ui/Tabs";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Save, Plus } from "lucide-react";

export function MainPlayground() {
	const { config, updateConfig, addExample, removeExample, updateExample } =
		usePlayground();
	const { runPrompt, isLoading, lastRun } = useRunPrompt();
	const { comparedRuns, addToCompare, removeFromCompare, clearCompare } =
		useCompare();
	const { history, addToHistory, deleteFromHistory, clearHistory } =
		useHistory();
	const { templates, saveTemplate, deleteTemplate } = useTemplates();

	const [activeTab, setActiveTab] = useState("response");

	const handleRun = async () => {
		const run = await runPrompt(config);
		if (run) {
			addToHistory(run);
			setActiveTab("response");
		}
	};

	const handleSaveTemplate = () => {
		const name = prompt("Enter a name for this template:");
		if (name) saveTemplate(name, config);
	};

	return (
		<div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
			<div className='lg:col-span-12 flex justify-end space-x-2'>
				<RunButton onClick={handleRun} isLoading={isLoading} />
			</div>

			{/* Left Column: Editor */}
			<div className='lg:col-span-8 space-y-6'>
				<PlaygroundEditor
					config={config}
					onUpdate={updateConfig}
					onAddExample={addExample}
					onRemoveExample={removeExample}
					onUpdateExample={updateExample}
				/>
			</div>

			{/* Right Column: Controls & View */}
			<div className='lg:col-span-4 space-y-6'>
				<ControlsPanel config={config} onUpdate={updateConfig} />

				<div className='sticky top-6'>
					<Card className='p-0 border-slate-200'>
						<Tabs
							value={activeTab}
							onValueChange={setActiveTab}
							items={[
								{ label: "Result", value: "response" },
								{ label: "Compare", value: "compare" },
								{ label: "Log", value: "history" },
							]}
							className='p-1.5 bg-slate-50 border-b border-border rounded-none'
						/>

						<div className='p-5 max-h-[600px] overflow-y-auto'>
							{activeTab === "response" && (
								<div className='space-y-4'>
									<ResponseDisplay run={lastRun} isLoading={isLoading} />
									{lastRun && (
										<div className='flex space-x-2'>
											<Button
												variant='outline'
												size='sm'
												className='flex-1'
												onClick={() => addToCompare(lastRun)}
											>
												<Plus className='mr-1.5 h-3.5 w-3.5' /> Compare
											</Button>
											<Button
												variant='outline'
												size='sm'
												className='flex-1'
												onClick={handleSaveTemplate}
											>
												<Save className='mr-1.5 h-3.5 w-3.5' /> Save
											</Button>
										</div>
									)}
								</div>
							)}

							{activeTab === "compare" && (
								<CompareView
									runs={comparedRuns}
									onRemove={removeFromCompare}
									onClear={clearCompare}
								/>
							)}

							{activeTab === "history" && (
								<ExperimentLog
									history={history}
									onDelete={deleteFromHistory}
									onClear={clearHistory}
									onSelect={(run) => {
										updateConfig(run.config);
										// setActiveTab("response");
									}}
								/>
							)}
						</div>
					</Card>
				</div>
			</div>

			<div className='lg:col-span-12 pt-8 border-t border-slate-100'>
				<TemplatesLibrary
					templates={templates}
					onDelete={deleteTemplate}
					onLoad={(tpl) => updateConfig(tpl.config)}
					onSave={handleSaveTemplate}
				/>
			</div>
		</div>
	);
}
