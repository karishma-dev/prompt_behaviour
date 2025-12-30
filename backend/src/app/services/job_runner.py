# Deprecated
import asyncio
from typing import List
from ..schemas.run import PlaygroundConfig, ExperimentRun
from ..services.runner import run_zero_shot
from ..db.crud import updated_job_status, get_job_by_id
from ..db.base import get_session

async def run_batch_job(job_id: str, configs: List[PlaygroundConfig]):
    """Run multiple experiments in parallel"""

    # Update job to running status
    with next(get_session()) as session:
        updated_job_status(session, job_id, "running", {"completed": 0, "total": len(configs)})

    semaphore = asyncio.Semaphore(5)

    async def run_with_limit(config: PlaygroundConfig):
        async with semaphore:
            return await run_single_experiment(config)
    
    tasks = [asyncio.create_task(run_with_limit(config)) for config in configs]
    
    results = []
    completed_count = 0

    for task in asyncio.as_completed(tasks):
        try:
            result = await task
            results.append(result.dict())
            completed_count += 1

            with next(get_session()) as session:
                progress = {"completed": completed_count, "total": len(configs)}
                updated_job_status(session, job_id, "running", progress)

        except Exception as e:
            print(f"Experiment failed: {e}")
            completed_count += 1

    with next(get_session()) as session:
        updated_job_status(session, job_id, "completed", {"completed": len(configs), "total": len(configs)}, results=results)

async def run_single_experiment(config: PlaygroundConfig) -> ExperimentRun:
    """Wrapper to run a single experiment"""
    return await run_zero_shot(config)

# asyncio.create_task() - Creates background tasks
# asyncio.as_completed() - Processes results as they complete
# Progress updates during execution