import { useState, useCallback } from "react";
import type { PlaygroundConfig, ExperimentRun } from "@/lib/types";

export function useRunPrompt() {
	const [isLoading, setIsLoading] = useState(false);
	const [lastRun, setLastRun] = useState<ExperimentRun | null>(null);

	const runPrompt = useCallback(async (config: PlaygroundConfig) => {
		setIsLoading(true);
		try {
			// Call the backend API (instead of local mock)
			const response = await fetch("http://localhost:8001/api/run", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ config }), // Send PlaygroundConfig as { config: ... }
			});

			if (!response.ok) {
				throw new Error(`API error: ${response.status} ${response.statusText}`);
			}

			const experimentRun: ExperimentRun = await response.json(); // Backend returns ExperimentRun
			setLastRun(experimentRun);
			setIsLoading(false);
			return experimentRun;
		} catch (error) {
			console.error("Run failed:", error);
			setIsLoading(false);
			// TODO: Add error state/UI feedback later
			throw error;
		}
	}, []);

	return {
		runPrompt,
		isLoading,
		lastRun,
	};
}
