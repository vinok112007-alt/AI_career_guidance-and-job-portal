from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models.vlsi_models import CodingProblem, CodingSubmission, StudentProfile, User
from routers.auth import _touch_activity
from schemas.vlsi_schemas import CodeExecuteRequest
from security.auth import get_current_user, get_current_user_optional
from services.hdl_runner import get_simulator_status, run_verilog_simulation
from services.seed_data import evaluate_user_achievements

router = APIRouter(prefix="/api/coding", tags=["Coding Practice & HDL Simulation"])


@router.get("/simulator-status")
def simulator_status():
    return get_simulator_status()


@router.get("/problems")
def list_problems(
    difficulty: Optional[str] = None,
    topic: Optional[str] = None,
    current_user: Optional[User] = Depends(get_current_user_optional),
    db: Session = Depends(get_db),
):
    query = db.query(CodingProblem)
    if difficulty and difficulty != "All":
        query = query.filter(CodingProblem.difficulty == difficulty)
    if topic and topic != "All":
        query = query.filter(CodingProblem.topic == topic)
    problems = query.order_by(CodingProblem.id).all()

    solved_ids = set()
    if current_user:
        rows = (
            db.query(CodingSubmission.problem_id)
            .filter(CodingSubmission.user_id == current_user.id, CodingSubmission.status == "passed")
            .distinct()
            .all()
        )
        solved_ids = {r[0] for r in rows}

    topics_all = sorted({p.topic for p in db.query(CodingProblem.topic).all()})
    return {
        "simulator": get_simulator_status(),
        "topics": topics_all,
        "problems": [
            {
                "id": p.id,
                "slug": p.slug,
                "title": p.title,
                "topic": p.topic,
                "difficulty": p.difficulty,
                "description": p.description,
                "module_signature": p.module_signature,
                "sample_input": p.sample_input,
                "expected_output": p.expected_output,
                "starter_code": p.starter_code,
                "hints": p.hints_json or [],
                "test_cases": p.test_cases_json or [],
                "solved": p.id in solved_ids,
            }
            for p in problems
        ],
    }


@router.post("/execute")
def execute_verilog_code(
    payload: CodeExecuteRequest,
    current_user: Optional[User] = Depends(get_current_user_optional),
    db: Session = Depends(get_db),
):
    problem = db.query(CodingProblem).filter(CodingProblem.id == payload.problem_id).first()
    if not problem:
        raise HTTPException(status_code=404, detail="Coding problem not found.")

    if payload.mode == "submit" and current_user is None:
        raise HTTPException(
            status_code=401,
            detail="Please log in to submit solutions and record solved progress in MySQL.",
        )

    sim_result = run_verilog_simulation(payload.code, problem.testbench_code)

    newly_unlocked = []
    submission_id = None
    if current_user is not None:
        sub = CodingSubmission(
            user_id=current_user.id,
            problem_id=problem.id,
            code=payload.code,
            mode=payload.mode,
            status=sim_result["status"],
            simulator_used="iverilog",
            stdout_log=sim_result.get("stdout", ""),
            stderr_log=sim_result.get("stderr", ""),
            execution_ms=sim_result.get("execution_ms", 0),
        )
        db.add(sub)
        profile = db.query(StudentProfile).filter(StudentProfile.user_id == current_user.id).first()
        if profile:
            _touch_activity(profile, minutes=15 if sim_result["passed"] else 5)
        db.commit()
        db.refresh(sub)
        submission_id = sub.id
        if sim_result["passed"]:
            newly_unlocked = evaluate_user_achievements(db, current_user.id)

    return {
        "problem_id": problem.id,
        "mode": payload.mode,
        "submission_id": submission_id,
        "persisted": current_user is not None,
        "newly_unlocked_achievements": newly_unlocked,
        **sim_result,
    }


@router.get("/submissions")
def list_my_submissions(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(CodingSubmission, CodingProblem.title)
        .join(CodingProblem, CodingSubmission.problem_id == CodingProblem.id)
        .filter(CodingSubmission.user_id == current_user.id)
        .order_by(CodingSubmission.submitted_at.desc())
        .limit(30)
        .all()
    )
    return {
        "submissions": [
            {
                "id": s.id,
                "problem_id": s.problem_id,
                "problem_title": title,
                "mode": s.mode,
                "status": s.status,
                "execution_ms": s.execution_ms,
                "submitted_at": s.submitted_at.isoformat() if s.submitted_at else None,
            }
            for s, title in rows
        ]
    }

