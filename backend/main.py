from typing import List, Optional, Dict
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Prompt Behavior Playground (dev)")

@app.get("/health")
async def health():
    return {"status": "ok"}

class RunRequest(BaseModel):
    system: Optional[str] = None
    user: str
    examples: Optional[List[Dict[str, str]]] = None
    params: Optional[Dict] = None

@app.post("/api/run")
async def run(request: RunRequest):
    prompt_preview = {
        "system": request.system,
        "user": request.user,
        "examples": request.examples or [],
        "params": request.params or {}
    }
    return {"prompt_preview": prompt_preview}