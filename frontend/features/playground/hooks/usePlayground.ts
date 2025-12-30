import { useState, useCallback } from "react";
import type { PlaygroundConfig, FewShotExample, PromptMode } from "@/lib/types";

export function usePlayground() {
	const [config, setConfig] = useState<PlaygroundConfig>({
		systemPrompt: "You are a helpful AI assistant.",
		userPrompt: "",
		mode: "zero-shot",
		examples: [],
		temperature: 0.7,
		topP: 1.0,
		maxTokens: 512,
	});

	const updateConfig = useCallback((updates: Partial<PlaygroundConfig>) => {
		setConfig((prev) => ({ ...prev, ...updates }));
	}, []);

	const addExample = useCallback(() => {
		const newExample: FewShotExample = {
			id: crypto.randomUUID(),
			input: "",
			output: "",
		};
		setConfig((prev) => ({
			...prev,
			examples: [...prev.examples, newExample],
			mode: "few-shot",
		}));
	}, []);

	const removeExample = useCallback((id: string) => {
		setConfig((prev) => ({
			...prev,
			examples: prev.examples.filter((ex) => ex.id !== id),
			mode: prev.examples.length <= 1 ? "zero-shot" : prev.mode,
		}));
	}, []);

	const updateExample = useCallback(
		(id: string, updates: Partial<FewShotExample>) => {
			setConfig((prev) => ({
				...prev,
				examples: prev.examples.map((ex) =>
					ex.id === id ? { ...ex, ...updates } : ex
				),
			}));
		},
		[]
	);

	return {
		config,
		updateConfig,
		addExample,
		removeExample,
		updateExample,
	};
}
