import { useState, useEffect, useCallback } from "react";
import type { ExperimentRun } from "@/lib/types";

const API_BASE = "http://localhost:8001/api";

export function useHistory() {
	const [history, setHistory] = useState<ExperimentRun[]>([]);

	const fetchHistory = useCallback(async () => {
		try {
			const response = await fetch(`${API_BASE}/experiments?limit=50`);
			if (response.ok) {
				const runs = await response.json();
				setHistory(
					runs.map((r: any) => ({
						id: r.id,
						timestamp: r.timestamp,
						config: r.config,
						response: r.response,
						provider: r.provider || "unknown",
						model: r.model || "unknown",
						latencyMs: r.latencyMs || 0,
						tokens: r.tokens,
						meta: r.meta,
					}))
				);
			}
		} catch (error) {
			console.error("Failed to fetch history:", error);
		}
	}, []);

	useEffect(() => {
		fetchHistory();
	}, [fetchHistory]);

	const addToHistory = useCallback(
		(run: ExperimentRun) => {
			setHistory((prev) => [run, ...prev]);
			fetchHistory();
		},
		[fetchHistory]
	);

	const deleteFromHistory = useCallback(async (id: string) => {
		try {
			await fetch(`${API_BASE}/experiments/${id}`, { method: "DELETE" });
			setHistory((prev) => prev.filter((r) => r.id !== id));
		} catch (error) {
			console.error("Failed to delete run:", error);
		}
	}, []);

	const clearHistory = useCallback(async () => {
		setHistory([]);
		fetchHistory();
	}, [fetchHistory]);

	return {
		history,
		addToHistory,
		deleteFromHistory,
		clearHistory,
	};
}
