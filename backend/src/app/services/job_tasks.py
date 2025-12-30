import asyncio
from typing import List
from rq import get_current_job
from ..schemas.run import PlaygroundConfig
from ..db.base import get_session
from ..db.crud import updated_job_status
from ..services.runner import run_zero_shot

def run_batch_job_task(job_id: str, configs_data: List[dict]):
    """RQ task to run a batch job."""
    current_job = get_current_job()

    configs = [PlaygroundConfig(**config) for config in configs_data]

    with next(get_session()) as session:
        updated_job_status(session, job_id, "running", {"completed": 0, "total": len(configs)})

    semaphore = asyncio.Semaphore(5)

    async def run_with_limit(config: PlaygroundConfig):
        async with semaphore:
            return await run_single_experiment(config)
        
    async def run_all_experiments():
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

    asyncio.run(run_all_experiments())
        

async def run_single_experiment(config: PlaygroundConfig):
    """Wrapper to run a single experiment"""
    return await run_zero_shot(config)