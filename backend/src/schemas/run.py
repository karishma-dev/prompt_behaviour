from typing import List, Optional, Dict, Any
from pydantic import BaseModel
from datetime import datetime

class FewShotExample(BaseModel):
    id: Optional[str] = None
    input: str
    output: str

class PlaygroundConfig(BaseModel):
    systemPrompt: Optional[str] = None
    userPrompt: str
    mode: str = "zero-shot" # "zero-shot" or "few-shot"
    examples: Optional[List[FewShotExample]] = None
    temperature: Optional[float] = 0.7
    topP: Optional[float] = 1.0
    maxTokens: Optional[int] = 512
    seed: Optional[int] = None

class RunRequest(BaseModel):
    config: PlaygroundConfig

class ExperimentRun(BaseModel):
    id: str
    timestamp: str
    config: PlaygroundConfig
    response: str
    provider: str
    model: str
    latencyMs: int
    tokens: Optional[Dict[str, int]] = None
    meta: Optional[Dict[str, Any]] = None
