export type PromptMode = "zero-shot" | "few-shot";

export interface Example {
	id: string;
	role: "user" | "assistant";
	content: string;
}

export interface FewShotExample {
	id: string;
	input: string;
	output: string;
}

export interface PlaygroundConfig {
	systemPrompt: string;
	userPrompt: string;
	mode: PromptMode;
	examples: FewShotExample[];
	temperature: number;
	topP: number;
	maxTokens: number;
	seed?: number;
}

export interface ExperimentRun {
	id: string;
	timestamp: string;
	config: PlaygroundConfig;
	response: string;
	latency?: number;
	provider?: string;
	model?: string;
}
