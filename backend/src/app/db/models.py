from sqlmodel import SQLModel, Field, Column, JSON
from typing import Optional, Dict, List
from datetime import datetime

class ExperimentRunModel(SQLModel, table=True):
    id: str = Field(primary_key=True)
    timestamp: str
    config: dict = Field(sa_column=Column(JSON))
    response: str
    provider: str
    model: str
    latency_ms: int = Field(alias="latencyMs")
    tokens: Optional[dict] = Field(sa_column=Column(JSON), default=None)
    meta: Optional[dict] = Field(sa_column=Column(JSON), default=None)

class TemplateModel(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    config: dict = Field(sa_column=Column(JSON))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    

class JobModel(SQLModel, table=True):
    id: str = Field(primary_key=True)
    status: str # e.g., "queued", "running", "completed", "failed"
    progress: Dict[str, int] = Field(sa_column=Column(JSON), default={"completed": 0, "total": 0})
    results: Optional[List[dict]] = Field(sa_column=Column(JSON), default=None)
    error: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)