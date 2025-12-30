import { useState, useCallback, useEffect } from "react";
import type { PlaygroundConfig } from "@/lib/types";

const STORAGE_KEY = "prompt_playground_templates";

export interface PromptTemplate {
	id: string;
	name: string;
	description?: string;
	config: PlaygroundConfig;
	createdAt: string;
}

export function useTemplates() {
	const [templates, setTemplates] = useState<PromptTemplate[]>([]);

	useEffect(() => {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved) {
			try {
				setTemplates(JSON.parse(saved));
			} catch (e) {
				console.error("Failed to parse templates", e);
			}
		}
	}, []);

	const saveTemplate = useCallback(
		(name: string, config: PlaygroundConfig, description?: string) => {
			const newTemplate: PromptTemplate = {
				id: crypto.randomUUID(),
				name,
				description,
				config: { ...config },
				createdAt: new Date().toISOString(),
			};

			setTemplates((prev) => {
				const updated = [newTemplate, ...prev];
				localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
				return updated;
			});

			return newTemplate;
		},
		[]
	);

	const deleteTemplate = useCallback((id: string) => {
		setTemplates((prev) => {
			const updated = prev.filter((t) => t.id !== id);
			localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
			return updated;
		});
	}, []);

	return {
		templates,
		saveTemplate,
		deleteTemplate,
	};
}
