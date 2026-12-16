from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.vlsi_models import Project, ProjectSubmission, StudentProfile, User
from routers.auth import _touch_activity
from schemas.vlsi_schemas import ProjectSubmitRequest
from security.auth import get_current_user, get_current_user_optional
from services.seed_data import evaluate_user_achievements

router = APIRouter(prefix="/api/projects", tags=["Mini Projects"])


@router.get("")
def list_projects(
    difficulty: Optional[str] = None,
    current_user: Optional[User] = Depends(get_current_user_optional),
    db: Session = Depends(get_db),
):
    query = db.query(Project)
    if difficulty and difficulty != "All":
        query = query.filter(Project.difficulty == difficulty)
    projects = query.order_by(Project.id).all()

    sub_map = {}
    if current_user:
        subs = db.query(ProjectSubmission).filter(ProjectSubmission.user_id == current_user.id).all()
        sub_map = {
            s.project_id: {
                "github_url": s.github_url,
                "summary_notes": s.summary_notes or "",
                "status": s.status,
                "submitted_at": s.submitted_at.isoformat() if s.submitted_at else None,
            }
            for s in subs
        }

    return {
        "projects": [
            {
                "id": pr.id,
                "slug": pr.slug,
                "title": pr.title,
                "difficulty": pr.difficulty,
                "category": pr.category,
                "description": pr.description,
                "objective": pr.objective,
                "required_concepts": pr.required_concepts_json or [],
                "diagram_type": pr.diagram_type,
                "verilog_source": pr.verilog_source,
                "testbench_source": pr.testbench_source,
                "simulation_instructions": pr.simulation_instructions,
                "expected_output": pr.expected_output,
                "submission": sub_map.get(pr.id),
            }
            for pr in projects
        ]
    }


@router.post("/{project_id}/submit")
def submit_project(
    project_id: int,
    payload: ProjectSubmitRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    proj = db.query(Project).filter(Project.id == project_id).first()
    if not proj:
        raise HTTPException(status_code=404, detail="Project not found.")

    url_clean = payload.github_url.strip()
    if not (url_clean.startswith("http://") or url_clean.startswith("https://")):
        raise HTTPException(status_code=422, detail="Please enter a valid http(s) repository or demo URL.")

    existing = (
        db.query(ProjectSubmission)
        .filter(ProjectSubmission.user_id == current_user.id, ProjectSubmission.project_id == proj.id)
        .first()
    )
    if existing:
        existing.github_url = url_clean
        existing.summary_notes = (payload.summary_notes or "").strip()
        existing.status = payload.status
    else:
        existing = ProjectSubmission(
            user_id=current_user.id,
            project_id=proj.id,
            github_url=url_clean,
            summary_notes=(payload.summary_notes or "").strip(),
            status=payload.status,
        )
        db.add(existing)

    profile = db.query(StudentProfile).filter(StudentProfile.user_id == current_user.id).first()
    if profile:
        _touch_activity(profile, minutes=30)

    db.commit()
    db.refresh(existing)
    newly_unlocked = evaluate_user_achievements(db, current_user.id)

    return {
        "message": "Project submission saved to MySQL.",
        "submission": {
            "id": existing.id,
            "project_id": proj.id,
            "github_url": existing.github_url,
            "summary_notes": existing.summary_notes,
            "status": existing.status,
            "submitted_at": existing.submitted_at.isoformat() if existing.submitted_at else None,
        },
        "newly_unlocked_achievements": newly_unlocked,
    }

