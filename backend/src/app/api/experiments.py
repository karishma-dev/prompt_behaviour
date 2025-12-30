from fastapi import APIRouter, HTTPException, Query
from typing import List
from ..schemas.run import ExperimentRun
from ..db.crud import get_runs, get_experiment_by_id, delete_experiment_by_id
from ..db.base import get_session

experiments_router = APIRouter()

@experiments_router.get("/experiments", response_model=List[ExperimentRun])
async def get_experiments(limit: int = Query(50, ge=1, le=100)):
    with next(get_session()) as session:
        runs = get_runs(session, limit)
        # Convert DB models to Pydantic models
        return [ExperimentRun(**run.dict(by_alias=True)) for run in runs]

@experiments_router.get("/experiments/{experiment_id}", response_model=ExperimentRun)
async def get_experiment(experiment_id: str):
    with next(get_session()) as session:
        run = get_experiment_by_id(session, experiment_id)
        if not run:
            raise HTTPException(status_code=404, detail="Run not found")
        return ExperimentRun(**run.dict(by_alias=True))

@experiments_router.delete("/experiments/{experiment_id}")
async def delete_experiment(experiment_id: str):
    with next(get_session()) as session:
        success = delete_experiment_by_id(session, experiment_id)
        if not success:
            raise HTTPException(status_code=404, detail="Run not found")
        return {"message": "Run deleted"}