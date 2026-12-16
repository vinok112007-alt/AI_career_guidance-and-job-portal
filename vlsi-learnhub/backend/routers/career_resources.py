from typing import Optional
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models.vlsi_models import LearningResource
from services.seed_assessments import CAREER_PATHWAYS_DATA, COMPANIES_DATA

router = APIRouter(prefix="/api", tags=["Resources & Career"])


@router.get("/resources")
def list_learning_resources(
    category: Optional[str] = None,
    level: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(LearningResource)
    if category and category != "All":
        query = query.filter(LearningResource.category == category)
    if level and level != "All":
        query = query.filter(LearningResource.level == level)
    rows = query.order_by(LearningResource.id).all()

    if search:
        q = search.strip().lower()
        rows = [
            r
            for r in rows
            if q in r.title.lower() or q in r.description.lower() or q in r.provider.lower() or q in r.category.lower()
        ]

    categories = [
        "NPTEL VLSI Courses",
        "Verilog Tutorials",
        "SystemVerilog Tutorials",
        "Digital Electronics Notes",
        "EDA Tool Tutorials",
        "Recommended Books",
        "YouTube Learning Resources",
        "Technical Documentation",
    ]
    return {
        "categories": categories,
        "resources": [
            {
                "id": r.id,
                "title": r.title,
                "category": r.category,
                "provider": r.provider,
                "url": r.url,
                "description": r.description,
                "level": r.level,
                "resource_type": r.resource_type,
            }
            for r in rows
        ],
    }


@router.get("/career/pathways")
def get_career_guidance():
    return {
        "pathways": CAREER_PATHWAYS_DATA,
        "companies": COMPANIES_DATA,
    }

