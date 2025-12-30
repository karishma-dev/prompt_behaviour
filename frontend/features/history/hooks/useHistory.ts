import { useState, useCallback, useEffect } from "react";
import type { ExperimentRun } from "@/lib/types";

const STORAGE_KEY = "prompt_playground_history";

export function useHistory() {
	const [history, setHistory] = useState<ExperimentRun[]>([]);

	// Load from localStorage on mount
	useEffect(() => {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved) {
			try {
				setHistory(JSON.parse(saved));
			} catch (e) {
				console.error("Failed to parse history", e);
			}
		}
	}, []);

	const addToHistory = useCallback((run: ExperimentRun) => {
		setHistory((prev) => {
			const updated = [run, ...prev].slice(0, 50); // Keep last 50
			localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
			return updated;
		});
	}, []);

	const deleteFromHistory = useCallback((id: string) => {
		setHistory((prev) => {
			const updated = prev.filter((run) => run.id !== id);
			localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
			return updated;
		});
	}, []);

	const clearHistory = useCallback(() => {
		setHistory([]);
		localStorage.removeItem(STORAGE_KEY);
	}, []);

	return {
		history,
		addToHistory,
		deleteFromHistory,
		clearHistory,
	};
}
