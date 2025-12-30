import { useState, useCallback } from "react";
import type { PlaygroundConfig, ExperimentRun } from "@/lib/types";

export function useRunPrompt() {
	const [isLoading, setIsLoading] = useState(false);
	const [lastRun, setLastRun] = useState<ExperimentRun | null>(null);

	const runPrompt = useCallback(async (config: PlaygroundConfig) => {
		setIsLoading(true);

		// Simulate API latency
		await new Promise((resolve) => setTimeout(resolve, 1500));

		const mockResponse = `This is a mock response demonstrating how the model might behave with:
- System Prompt: "${config.systemPrompt.slice(0, 30)}..."
- Temperature: ${config.temperature}
- Mode: ${config.mode.toUpperCase()}

The Prompt Behavior Playground helps you analyze these variables across multiple runs to find the optimal configuration for your use case.`;

		const newRun: ExperimentRun = {
			id: crypto.randomUUID(),
			timestamp: new Date().toISOString(),
			config: { ...config },
			response: mockResponse,
			latency: Math.floor(Math.random() * 500) + 200,
			provider: "Mock Provider",
			model: "gpt-4o-mock",
		};

		setLastRun(newRun);
		setIsLoading(false);
		return newRun;
	}, []);

	return {
		runPrompt,
		isLoading,
		lastRun,
	};
}
