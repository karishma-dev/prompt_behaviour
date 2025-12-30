from sqlmodel import Session
from .models import ExperimentRunModel, TemplateModel, JobModel
from ..schemas.run import ExperimentRun, PlaygroundConfig, JobStatusResponse
from datetime import datetime
from typing import Dict, List

def save_run(session: Session, run: ExperimentRun):
    db_run = ExperimentRunModel(**run.dict())
    session.add(db_run)
    session.commit()

def get_runs(session: Session, limit: int = 50):
    return session.query(ExperimentRunModel).order_by(ExperimentRunModel.timestamp.desc()).limit(limit).all()

def get_experiment_by_id(session: Session, experiment_id: int):
    return session.query(ExperimentRunModel).filter(ExperimentRunModel.id == experiment_id).first()

def delete_experiment_by_id(session: Session, experiment_id: int):
    experiment = session.query(ExperimentRunModel).filter(ExperimentRunModel.id == experiment_id).first()
    if experiment:
        session.delete(experiment)
        session.commit()
        return True
    return False

def save_template(session: Session, name: str, config: PlaygroundConfig):
    db_template = TemplateModel(name=name, config=config.dict())
    session.add(db_template)
    session.commit()
    return db_template.id

def get_templates(session: Session):
    return session.query(TemplateModel).order_by(TemplateModel.created_at.desc()).all()

def get_template_by_id(session: Session, template_id: int):
    return session.query(TemplateModel).filter(TemplateModel.id == template_id).first()

def delete_template_by_id(session: Session, template_id: int):
    template = session.query(TemplateModel).filter(TemplateModel.id == template_id).first()
    if template:
        session.delete(template)
        session.commit()
        return True
    return False

def create_job(session: Session, job_id: str, total_runs: int) -> JobModel:
    job = JobModel(id=job_id, status="queued", progress={"completed": 0, "total": total_runs})
    session.add(job)
    session.commit()
    return job

def updated_job_status(session: Session, job_id: str, status: str, progress: Dict[str, int], results: List[dict] = None, error: str = None) -> JobModel:
    job = session.query(JobModel).filter(JobModel.id == job_id).first()
    if job:
        job.status = status
        job.progress = progress
        if results is not None:
            job.results = results
        if error is not None:
            job.error = error
        job.updated_at = datetime.utcnow()
        session.commit()
    return job

def get_job_by_id(session: Session, job_id: str) -> JobModel:
    return session.query(JobModel).filter(JobModel.id == job_id).first()

def get_jobs(session: Session, limit: int = 20, offset: int = 0, status: str = None) -> List[JobModel]:
    query = session.query(JobModel)
    if status:
        query = query.filter(JobModel.status == status)

    jobs = query.order_by(JobModel.created_at.desc()).offset(offset).limit(limit).all()
    return {
        "jobs": jobs,
        "total": query.count()
    }
