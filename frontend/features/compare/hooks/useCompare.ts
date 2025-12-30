import { useState, useCallback } from "react";
import type { ExperimentRun } from "@/lib/types";

export function useCompare() {
	const [comparedRuns, setComparedRuns] = useState<ExperimentRun[]>([]);

	const addToCompare = useCallback((run: ExperimentRun) => {
		setComparedRuns((prev) => {
			// Don't add if already present
			if (prev.some((r) => r.id === run.id)) return prev;
			// Limit to 4 runs for UI sanity
			if (prev.length >= 4) return [...prev.slice(1), run];
			return [...prev, run];
		});
	}, []);

	const removeFromCompare = useCallback((id: string) => {
		setComparedRuns((prev) => prev.filter((r) => r.id !== id));
	}, []);

	const clearCompare = useCallback(() => {
		setComparedRuns([]);
	}, []);

	return {
		comparedRuns,
		addToCompare,
		removeFromCompare,
		clearCompare,
	};
}
