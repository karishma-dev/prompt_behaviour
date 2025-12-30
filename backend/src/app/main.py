from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import experiments, run, templates, jobs

app = FastAPI(title="Prompt Behavior Playground (dev)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health():
    return {"status": "ok"}

app.include_router(run.run_router, prefix="/api")
app.include_router(templates.templates_router, prefix="/api")
app.include_router(experiments.experiments_router, prefix="/api")
app.include_router(jobs.jobs_router, prefix="/api")