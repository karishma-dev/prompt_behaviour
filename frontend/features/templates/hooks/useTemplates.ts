import { useState, useEffect, useCallback } from "react";
import type { PlaygroundConfig } from "@/lib/types";

export interface PromptTemplate {
	id: number;
	name: string;
	config: PlaygroundConfig;
}

const API_BASE = "http://localhost:8001/api";

export function useTemplates() {
	const [templates, setTemplates] = useState<PromptTemplate[]>([]);

	const fetchTemplates = useCallback(async () => {
		try {
			const response = await fetch(`${API_BASE}/templates`);
			if (response.ok) {
				const data = await response.json();
				setTemplates(data);
			}
		} catch (error) {
			console.error("Failed to fetch templates:", error);
		}
	}, []);

	useEffect(() => {
		fetchTemplates();
	}, [fetchTemplates]);

	const saveTemplate = useCallback(
		async (name: string, config: PlaygroundConfig) => {
			try {
				const response = await fetch(`${API_BASE}/templates`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ name, config }),
				});
				if (response.ok) {
					fetchTemplates();
				}
			} catch (error) {
				console.error("Failed to save template:", error);
			}
		},
		[fetchTemplates]
	);

	const deleteTemplate = useCallback(async (id: number) => {
		try {
			await fetch(`${API_BASE}/templates/${id}`, { method: "DELETE" });
			setTemplates((prev) => prev.filter((t) => t.id !== id));
		} catch (error) {
			console.error("Failed to delete template:", error);
		}
	}, []);

	return {
		templates,
		saveTemplate,
		deleteTemplate,
	};
}
