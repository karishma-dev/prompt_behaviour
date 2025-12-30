import React from "react";
import { cn } from "@/lib/utils/cn";

interface TabsProps {
	value: string;
	onValueChange: (value: string) => void;
	items: { label: string; value: string }[];
	className?: string;
}

export function Tabs({ value, onValueChange, items, className }: TabsProps) {
	return (
		<div
			className={cn(
				"flex space-x-1 rounded-radius-custom bg-slate-100 p-1",
				className
			)}
		>
			{items.map((item) => (
				<button
					key={item.value}
					onClick={() => onValueChange(item.value)}
					className={cn(
						"w-full rounded-[calc(var(--radius)-0.25rem)] py-1.5 text-sm font-medium leading-5 transition-all duration-200",
						value === item.value
							? "bg-white text-slate-900 shadow-sm"
							: "text-slate-600 hover:text-slate-900 hover:bg-white/50"
					)}
				>
					{item.label}
				</button>
			))}
		</div>
	);
}
