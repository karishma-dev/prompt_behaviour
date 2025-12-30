from fastapi import APIRouter, HTTPException
from ..services.runner import run_zero_shot
from ..schemas.run import RunRequest, ExperimentRun

run_router = APIRouter()

@run_router.post("/run")
async def run(request: RunRequest) -> ExperimentRun:
   try:
        result = await run_zero_shot(request.config)
        return result
   except Exception as e:
        raise HTTPException(status_code=500, detail=f"Run failed: {str(e)}")