from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from uuid import uuid4
from ..db.base import get_session
from ..db.crud import create_job, get_job_by_id, updated_job_status, get_jobs
from ..schemas.run import BatchRunRequest, ExperimentRun, JobStatusResponse
from ..services.job_tasks import run_batch_job_task
from src.config.redis import experiment_queue
from datetime import datetime

jobs_router = APIRouter()

@jobs_router.post("/batch-run")
async def start_batch_run(request: BatchRunRequest):
    """Start a batch of experiments."""
    job_id = str(uuid4())

    with next(get_session()) as session:
        create_job(session, job_id, len(request.runs))

    configs_data = [config.dict() for config in request.runs]

    rq_job = experiment_queue.enqueue(
        run_batch_job_task,
        job_id,
        configs_data,
        job_timeout=3600,
        result_ttl=86400
    )

    return {
        "job_id": job_id,
        "rqJobId": rq_job.id,
        "queued_at": datetime.utcnow().isoformat(),
        "message": f"Started batch job with {len(request.runs)} experiments."
    }

@jobs_router.get("/jobs/{job_id}")
async def get_job_status(job_id: str):
    """Get job status and results."""
    with next(get_session()) as session:
        job = get_job_by_id(session, job_id)

        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        
        results = None
        if job.results:
            results = [ExperimentRun(**result) for result in job.results]

        return JobStatusResponse(
            id=job.id,
            status=job.status,
            progress=job.progress,
            results=results,
            queuedAt=job.created_at.isoformat(),
            createdAt=job.created_at.isoformat() if job.status != "queued" else None,
            updatedAt=job.updated_at.isoformat() if job.status == "completed" else None,
        )
    
@jobs_router.delete("/jobs/{job_id}")
async def delete_job(job_id: str):
    """Cancel a running job."""
    with next(get_session()) as session:
        job = get_job_by_id(session, job_id)

        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        
        if job.status == "completed":
            raise HTTPException(status_code=400, detail="Cannot cancel completed job")
        
        with next(get_session()) as session:
            updated_job_status(session, job_id, "cancelled", job.progress)

        return {"message": "Job cancelled", "job_id": job_id}
    
@jobs_router.get("/jobs")
async def list_jobs(
    limit: int = Query(20, ge=1,le=100),
    offset: int = Query(0, ge=0),
    status: Optional[str] = None
):
    """List jobs with pagination and optional status filter."""
    with next(get_session()) as session:
        jobs = get_jobs(session, limit, offset, status)
        return {
            "jobs": [
                {
                    "id": job.id,
                    "status": job.status,
                    "progress": job.progress,
                    "createdAt": job.created_at.isoformat(),
                    "completedAt": job.updated_at.isoformat() if job.status == "completed" else None,
                }
                for job in jobs.jobs
            ],
            "total": jobs.total,
            "limit": limit,
            "offset": offset
        }