import { MainPlayground } from "../features/playground/components/MainPlayground";

export default function Home() {
	return (
		<div className='min-h-screen bg-[#fafafa]'>
			{/* Navigation Header */}
			<header className='sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md'>
				<div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
					<div className='flex h-16 items-center justify-between'>
						<div className='flex items-center space-x-3'>
							<div className='flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 shadow-md shadow-teal-500/20'>
								<span className='text-lg font-black text-white italic'>P</span>
							</div>
							<h1 className='text-xl font-bold tracking-tight text-slate-900'>
								Prompt
								<span className='text-teal-600 underline decoration-teal-500/30 decoration-4 underline-offset-4'>
									Playground
								</span>
							</h1>
						</div>
						<div className='flex items-center space-x-4'>
							<span className='hidden sm:inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 border border-amber-100 italic'>
								MVP Demo
							</span>
						</div>
					</div>
				</div>
			</header>

			{/* Main Content Area */}
			<main className='mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
				<div className='mb-10 max-w-3xl'>
					<h2 className='text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl mb-4'>
						Master the Art of <span className='text-teal-600'>Prompting</span>
					</h2>
					<p className='text-lg text-slate-500 leading-relaxed font-medium'>
						Experiment with zero-shot and few-shot strategies. Adjust model
						variables and compare results side-by-side to find the perfect
						prompt structure.
					</p>
				</div>

				<MainPlayground />
			</main>

			{/* Footer */}
			<footer className='mt-24 border-t border-slate-200 py-12 bg-white'>
				<div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center'>
					<p className='text-sm font-medium text-slate-400'>
						Prompt Behavior Playground &copy; 2025 • Designed for iterative
						engineering
					</p>
				</div>
			</footer>
		</div>
	);
}
