from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from ..schemas.run import PlaygroundConfig
from ..db.crud import save_template, get_templates, get_template_by_id, delete_template_by_id
from ..db.base import get_session

class TemplateRequest(BaseModel):
    name: str
    config: PlaygroundConfig

templates_router = APIRouter()

@templates_router.get("/templates")
async def list_templates():
    with next(get_session()) as session:
        templates = get_templates(session)
        return [{"id": t.id, "name": t.name, "config": t.config} for t in templates]

@templates_router.post("/templates")
async def create_template(req: TemplateRequest):
    with next(get_session()) as session:
        template_id = save_template(session, req.name, req.config)
        return {"id": template_id}

@templates_router.get("/templates/{template_id}")
async def get_template(template_id: int):
    with next(get_session()) as session:
        template = get_template_by_id(session, template_id)
        if not template:
            raise HTTPException(status_code=404, detail="Template not found")
        return {"id": template.id, "name": template.name, "config": template.config}

@templates_router.delete("/templates/{template_id}")
async def delete_template(template_id: int):
    with next(get_session()) as session:
        if delete_template_by_id(session, template_id):
            return {"message": "Template deleted"}
        raise HTTPException(status_code=404, detail="Template not found")
async def delete_template(template_id: int):
    with next(get_session()) as session:
        success = delete_template_by_id(session, template_id)
        if success:
            return {"status": "Template deleted"}
        return {"error": "Template not found"}, 404
