import React from "react";
import { Button } from "@/components/ui/Button";
import { Play, Sparkles } from "lucide-react";

interface RunButtonProps {
	onClick: () => void;
	isLoading: boolean;
	disabled?: boolean;
}

export function RunButton({ onClick, isLoading, disabled }: RunButtonProps) {
	return (
		<Button
			onClick={onClick}
			isLoading={isLoading}
			disabled={disabled}
			size='lg'
			className='w-full sm:w-auto min-w-[160px] shadow-lg shadow-teal-500/20'
		>
			{!isLoading && (
				<>
					<Play className='mr-2 h-4 w-4 fill-white' />
					Run Experiment
				</>
			)}
			{isLoading && (
				<>
					<Sparkles className='mr-2 h-4 w-4 animate-pulse' />
					Generating...
				</>
			)}
		</Button>
	);
}
