from collections import Counter, defaultdict
from datetime import datetime, timedelta
import html
import json
import os
import re
import time
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Request
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy import func, or_, text
from sqlalchemy.orm import Session

from app.database import SessionLocal, engine
from app.models.admin import (
    ActivityLog,
    Admin,
    AiUsageLog,
    Announcement,
    CodingProblem,
    CodingSubmission,
    LearningResource,
    MockInterviewSession,
    MockTest,
    PortalCertificate,
    SupportTicket,
    TestQuestion,
    log_platform_activity,
)
from app.models.aiml import (
    Achievement,
    StudentPlannerTask,
    StudentProgress,
    StudentStudyPreference,
    TestAttempt,
)
from app.models.ev import EvProgress, EvQuizAttempt
from app.models.recruiter import (
    Interview,
    Job,
    JobApplication,
    Notification,
    Recruiter,
    ShortlistedCandidate,
)
from app.models.robotics import RoboticsProgress, RoboticsQuizAttempt
from app.models.student import Student
from app.schemas.admin import (
    AccountStatusUpdate,
    AdminJobActionRequest,
    AdminJobEditRequest,
    AdminNotificationSend,
    AdminPasswordChange,
    AdminProfileUpdate,
    AnnouncementCreate,
    CodingProblemCreate,
    LearningResourceCreate,
    RecruiterVerificationUpdate,
    SupportTicketCreate,
    SupportTicketUpdate,
    TestQuestionCreate,
)
from app.utils.jwt import create_access_token, decode_token_payload
from app.utils.security import hash_password, verify_password
from app.utils.email_sender import send_portal_email

router = APIRouter(prefix="/admin", tags=["Admin"])
admin_oauth2 = OAuth2PasswordBearer(tokenUrl="/admin/login")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_current_admin(
    token: str = Depends(admin_oauth2),
    db: Session = Depends(get_db),
) -> Admin:
    payload = decode_token_payload(token)
    if payload.get("role") != "admin":
        raise HTTPException(
            status_code=403,
            detail="Administrator role required to access this resource",
        )
    admin_id = payload.get("admin_id")
    username = payload.get("sub")
    admin_obj = None
    if admin_id:
        admin_obj = db.query(Admin).filter(Admin.id == admin_id).first()
    if admin_obj is None and username:
        admin_obj = (
            db.query(Admin)
            .filter(or_(Admin.username == username, Admin.email == username))
            .first()
        )
    if admin_obj is None:
        raise HTTPException(status_code=401, detail="Admin account not found")
    return admin_obj


# ---------------- HELPERS ---------------- #

def _parse_json_list(raw: Any) -> List[str]:
    if not raw:
        return []
    if isinstance(raw, list):
        return [str(x).strip() for x in raw if str(x).strip()]
    txt = str(raw).strip()
    if not txt:
        return []
    try:
        parsed = json.loads(txt)
        if isinstance(parsed, list):
            return [str(x).strip() for x in parsed if str(x).strip()]
        if isinstance(parsed, dict):
            return [str(v).strip() for v in parsed.values() if str(v).strip()]
    except Exception:
        pass
    return [p.strip() for p in re.split(r"[,;\n]+", txt) if p.strip()]


def _safe_resume_dict(student: Student) -> Dict[str, Any]:
    raw = (student.resume_data or "").strip()
    if not raw:
        return {}
    try:
        parsed = json.loads(raw)
        if isinstance(parsed, dict):
            return parsed
    except Exception:
        pass
    return {}


def _has_real_resume(student: Student) -> bool:
    rd = _safe_resume_dict(student)
    if not rd:
        return False
    for v in rd.values():
        if isinstance(v, str) and v.strip():
            return True
        if isinstance(v, list) and len(v) > 0:
            return True
        if isinstance(v, dict) and any(bool(sub) for sub in v.values()):
            return True
    return False


def _student_skills(student: Student) -> List[str]:
    skills = _parse_json_list(student.skills)
    if not skills:
        rd = _safe_resume_dict(student)
        skills = _parse_json_list(rd.get("skills"))
    return skills


def _date_window(range_period: str, start_date: Optional[str], end_date: Optional[str]):
    now = datetime.utcnow()
    rp = (range_period or "6m").lower().strip()
    if rp == "custom" and start_date and end_date:
        try:
            dt_start = datetime.strptime(start_date[:10], "%Y-%m-%d")
            dt_end = datetime.strptime(end_date[:10], "%Y-%m-%d").replace(hour=23, minute=59, second=59)
            return dt_start, dt_end, "day" if (dt_end - dt_start).days <= 45 else "month"
        except ValueError:
            pass
    if rp == "7d":
        return (now - timedelta(days=6)).replace(hour=0, minute=0, second=0, microsecond=0), now, "day"
    if rp == "30d":
        return (now - timedelta(days=29)).replace(hour=0, minute=0, second=0, microsecond=0), now, "day"
    if rp == "12m":
        return (now - timedelta(days=364)).replace(hour=0, minute=0, second=0, microsecond=0), now, "month"
    # Default 6m
    return (now - timedelta(days=180)).replace(hour=0, minute=0, second=0, microsecond=0), now, "month"


def _build_time_buckets(dt_start: datetime, dt_end: datetime, granularity: str) -> List[Dict[str, Any]]:
    buckets = []
    if granularity == "day":
        cur = dt_start.replace(hour=0, minute=0, second=0, microsecond=0)
        end_d = dt_end.replace(hour=0, minute=0, second=0, microsecond=0)
        while cur <= end_d:
            buckets.append({"key": cur.strftime("%Y-%m-%d"), "label": cur.strftime("%d %b")})
            cur += timedelta(days=1)
        return buckets
    y, m = dt_start.year, dt_start.month
    while (y, m) <= (dt_end.year, dt_end.month):
        dt = datetime(y, m, 1)
        buckets.append({"key": dt.strftime("%Y-%m"), "label": dt.strftime("%b %Y")})
        m += 1
        if m > 12:
            m = 1
            y += 1
    return buckets


def _ai_service_status() -> Dict[str, Any]:
    """Inspect real environment config without ever exposing key material."""
    has_gemini = bool(os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY"))
    has_openai = bool(os.getenv("OPENAI_API_KEY"))
    return {
        "external_llm_configured": has_gemini or has_openai,
        "provider_status": "Configured" if (has_gemini or has_openai) else "Not Configured (Using Local Engine)",
        "gemini_configured": has_gemini,
        "openai_configured": has_openai,
        "local_ai_mentor_available": True,
    }


def _admin_public_dict(admin_obj: Admin) -> Dict[str, Any]:
    return {
        "id": admin_obj.id,
        "username": admin_obj.username,
        "email": admin_obj.email or "",
        "full_name": admin_obj.full_name or admin_obj.username,
        "role_label": admin_obj.role_label or "Super Admin",
        "last_login_at": admin_obj.last_login_at.isoformat() if admin_obj.last_login_at else None,
        "created_at": admin_obj.created_at.isoformat() if admin_obj.created_at else None,
    }


def _compute_student_performance_bundle(
    stu: Student,
    prog_rows: List[StudentProgress],
    ev_prog_rows: List[EvProgress],
    rob_prog_rows: List[RoboticsProgress],
    test_rows: List[TestAttempt],
    ev_quiz_rows: List[EvQuizAttempt],
    rob_quiz_rows: List[RoboticsQuizAttempt],
    coding_rows: List[CodingSubmission],
    mock_iv_rows: List[MockInterviewSession],
    ai_rows: List[AiUsageLog],
    app_rows: List[JobApplication],
    sl_rows: List[ShortlistedCandidate],
    iv_rows: List[Interview],
    ach_rows: List[Achievement],
    cert_rows: List[PortalCertificate],
    planner_rows: List[StudentPlannerTask],
    jobs_by_id: Dict[int, Job],
    include_history: bool = False,
) -> Dict[str, Any]:
    completed_modules = sum(1 for r in prog_rows if r.completed)
    in_progress_modules = sum(1 for r in prog_rows if not r.completed and (r.progress_percent or 0) > 0)
    ev_completed = sum(1 for r in ev_prog_rows if r.completed)
    rob_completed = sum(1 for r in rob_prog_rows if r.completed)
    total_completed_learning = completed_modules + ev_completed + rob_completed

    # Aptitude vs Technical/Domain Test attempts distinguished cleanly
    aptitude_attempts = [t for t in test_rows if "aptitude" in (t.test_title or "").lower()]
    technical_attempts = [t for t in test_rows if "aptitude" not in (t.test_title or "").lower()]
    total_quiz_attempts = len(test_rows) + len(ev_quiz_rows) + len(rob_quiz_rows)

    all_percentages = [float(t.percentage) for t in test_rows if t.percentage is not None]
    all_percentages.extend(float(q.percentage) for q in ev_quiz_rows if q.percentage is not None)
    all_percentages.extend(float(q.percentage) for q in rob_quiz_rows if q.percentage is not None)
    avg_assessment_pct = round(sum(all_percentages) / len(all_percentages), 1) if all_percentages else None

    apt_pcts = [float(t.percentage) for t in aptitude_attempts if t.percentage is not None]
    aptitude_avg_pct = round(sum(apt_pcts) / len(apt_pcts), 1) if apt_pcts else None

    tech_pcts = [float(t.percentage) for t in technical_attempts if t.percentage is not None]
    tech_pcts.extend(float(q.percentage) for q in ev_quiz_rows if q.percentage is not None)
    tech_pcts.extend(float(q.percentage) for q in rob_quiz_rows if q.percentage is not None)
    technical_avg_pct = round(sum(tech_pcts) / len(tech_pcts), 1) if tech_pcts else None

    accepted_problem_ids = {c.problem_id for c in coding_rows if (c.status or "").lower() == "accepted"}
    coding_solved_count = len(accepted_problem_ids)
    coding_total_submissions = len(coding_rows)

    mock_interview_count = len(mock_iv_rows)
    ai_usage_count = len(ai_rows)
    has_resume = _has_real_resume(stu)
    skills = _student_skills(stu)

    apps_count = len(app_rows)
    shortlisted_count = len(sl_rows) + sum(1 for a in app_rows if (a.status or "") == "Shortlisted")
    # Deduplicate shortlisted count only via applications or shortlisted table max if distinct
    shortlisted_distinct = len({a.job_id for a in app_rows if (a.status or "") == "Shortlisted"} | {s.job_id or s.id for s in sl_rows})
    interviews_count = len(iv_rows)
    selected_apps = sum(1 for a in app_rows if (a.status or "") == "Selected")

    # Authentic statuses (Completed | In Progress | Not Started | No Data Available)
    if total_completed_learning > 0:
        learning_status = "Completed" if total_completed_learning >= 3 else "In Progress"
    elif in_progress_modules > 0 or len(planner_rows) > 0:
        learning_status = "In Progress"
    else:
        learning_status = "No Data Available"

    resume_status = "Completed" if has_resume else "Not Started"
    if len(skills) >= 3 or coding_solved_count > 0 or len(technical_attempts) > 0:
        tech_skill_status = "Completed" if (len(skills) >= 3 and (coding_solved_count > 0 or len(technical_attempts) > 0)) else "In Progress"
    else:
        tech_skill_status = "No Data Available"

    if len(aptitude_attempts) > 0:
        aptitude_status = "Completed" if any(a.passed for a in aptitude_attempts) else "In Progress"
    else:
        aptitude_status = "Not Started"

    if mock_interview_count > 0 or interviews_count > 0:
        interview_prep_status = "Completed" if (mock_interview_count > 0 and interviews_count > 0) else "In Progress"
    else:
        interview_prep_status = "Not Started"

    if selected_apps > 0:
        placement_status = "Selected"
    elif interviews_count > 0:
        placement_status = "Interviewing"
    elif shortlisted_distinct > 0:
        placement_status = "Shortlisted"
    elif apps_count > 0:
        placement_status = "Applied"
    else:
        placement_status = "Not Applied"

    # Weighted learning progress only when progress records exist
    if prog_rows:
        learning_progress_pct = round(
            sum(100.0 if p.completed else float(p.progress_percent or 0.0) for p in prog_rows) / len(prog_rows),
            1,
        )
    elif total_completed_learning > 0:
        learning_progress_pct = 100.0
    else:
        learning_progress_pct = None

    has_any_activity = (
        total_completed_learning > 0
        or total_quiz_attempts > 0
        or coding_total_submissions > 0
        or mock_interview_count > 0
        or ai_usage_count > 0
        or apps_count > 0
        or len(ach_rows) > 0
        or len(cert_rows) > 0
        or has_resume
    )

    out = {
        "id": stu.id,
        "full_name": stu.full_name,
        "email": stu.email,
        "phone": stu.phone or "",
        "college": stu.college or "Data unavailable",
        "department": stu.department or "Data unavailable",
        "year": stu.year or "Data unavailable",
        "graduation_year": stu.graduation_year or "Data unavailable",
        "cgpa": stu.cgpa,
        "avatar_url": stu.avatar_url or "",
        "skills": skills,
        "preferred_domain": stu.preferred_domain or "",
        "career_goal": stu.career_goal or "",
        "xp": int(stu.xp or 0),
        "streak": int(stu.streak or 0),
        "placement_score": float(stu.placement_score) if stu.placement_score is not None else None,
        "account_status": stu.account_status or "Active",
        "last_login_at": stu.last_login_at.isoformat() if stu.last_login_at else None,
        "created_at": stu.created_at.isoformat() if stu.created_at else None,
        "has_resume": has_resume,
        "learning_performance": {
            "completed_modules": total_completed_learning,
            "in_progress_modules": in_progress_modules,
            "aptitude_tests_count": len(aptitude_attempts),
            "technical_assessments_count": len(technical_attempts) + len(ev_quiz_rows) + len(rob_quiz_rows),
            "total_test_attempts": total_quiz_attempts,
            "coding_problems_solved": coding_solved_count,
            "coding_submissions_total": coding_total_submissions,
            "mock_interview_sessions": mock_interview_count,
            "ai_guidance_usage": ai_usage_count,
            "learning_progress_pct": learning_progress_pct,
            "avg_assessment_score": avg_assessment_pct,
            "aptitude_avg_score": aptitude_avg_pct,
            "technical_avg_score": technical_avg_pct,
            "achievements_count": len(ach_rows),
            "certificates_count": len(cert_rows),
            "planner_tasks_completed": sum(1 for t in planner_rows if (t.status or "").lower() == "completed"),
            "planner_tasks_total": len(planner_rows),
            "status_label": learning_status,
            "has_recorded_activity": has_any_activity,
        },
        "career_readiness": {
            "resume_status": resume_status,
            "technical_skill_status": tech_skill_status,
            "aptitude_status": aptitude_status,
            "interview_prep_status": interview_prep_status,
            "applications_count": apps_count,
            "shortlisted_count": shortlisted_distinct,
            "interviews_count": interviews_count,
            "selected_count": selected_apps,
            "placement_status": placement_status,
        },
    }

    if include_history:
        history: List[Dict[str, Any]] = []
        if stu.created_at:
            history.append({
                "type": "Registration",
                "title": "Registered on VP Career Guidance",
                "detail": f"Department: {stu.department or 'N/A'}, Year: {stu.year or 'N/A'}",
                "timestamp": stu.created_at.isoformat(),
            })
        if stu.last_login_at:
            history.append({
                "type": "Login",
                "title": "Last recorded portal login",
                "detail": f"Account Status: {stu.account_status or 'Active'}",
                "timestamp": stu.last_login_at.isoformat(),
            })
        for p in prog_rows:
            if p.updated_at:
                history.append({
                    "type": "Learning Module",
                    "title": f"{'Completed' if p.completed else 'In Progress'}: {p.module_id}",
                    "detail": f"Type: {p.module_type} • Progress: {round(p.progress_percent or 0, 1)}%",
                    "timestamp": p.updated_at.isoformat(),
                })
        for ep in ev_prog_rows:
            if ep.updated_at:
                history.append({
                    "type": "EV Domain Activity",
                    "title": f"{ep.item_type.title()}: {ep.item_id}",
                    "detail": f"{'Completed' if ep.completed else 'In Progress'} • Score: {ep.score or 0}",
                    "timestamp": ep.updated_at.isoformat(),
                })
        for rp in rob_prog_rows:
            if rp.updated_at:
                history.append({
                    "type": "Robotics Domain Activity",
                    "title": f"{rp.item_type.title()}: {rp.item_id}",
                    "detail": f"{'Completed' if rp.completed else 'In Progress'} • Score: {rp.score or 0}",
                    "timestamp": rp.updated_at.isoformat(),
                })
        for t in test_rows:
            if t.attempted_at:
                history.append({
                    "type": "Assessment",
                    "title": t.test_title or f"Test #{t.test_id}",
                    "detail": f"Score: {t.score}/{t.total_marks} ({round(t.percentage or 0, 1)}%) • {'Passed' if t.passed else 'Needs Review'}",
                    "timestamp": t.attempted_at.isoformat(),
                })
        for cs in coding_rows:
            if cs.submitted_at:
                history.append({
                    "type": "Coding Submission",
                    "title": f"Problem #{cs.problem_id} ({cs.language or 'code'})",
                    "detail": f"Status: {cs.status or 'Submitted'} • Cases: {cs.passed_cases}/{cs.total_cases}",
                    "timestamp": cs.submitted_at.isoformat(),
                })
        for ap in app_rows:
            if ap.applied_at:
                jb = jobs_by_id.get(ap.job_id)
                history.append({
                    "type": "Job Application",
                    "title": f"Applied for {jb.title if jb else f'Job #{ap.job_id}'}",
                    "detail": f"{jb.company_name if jb else ''} • Status: {ap.status or 'Pending'}",
                    "timestamp": ap.applied_at.isoformat(),
                })
        for iv in iv_rows:
            ts = iv.created_at
            if ts:
                jb = jobs_by_id.get(iv.job_id) if iv.job_id else None
                history.append({
                    "type": "Interview",
                    "title": f"{iv.round_name} ({jb.title if jb else 'Interview'})",
                    "detail": f"{iv.interview_date} at {iv.interview_time} ({iv.mode}) • Status: {iv.status}",
                    "timestamp": ts.isoformat(),
                })
        for mi in mock_iv_rows:
            if mi.completed_at:
                history.append({
                    "type": "Mock Interview",
                    "title": f"Mock Interview: {mi.category or 'General'}",
                    "detail": f"Questions: {mi.questions_count} • Score: {mi.overall_score}",
                    "timestamp": mi.completed_at.isoformat(),
                })
        for ai in ai_rows:
            if ai.created_at:
                history.append({
                    "type": "AI Guidance",
                    "title": f"AI Feature: {ai.feature_type}",
                    "detail": ai.prompt_summary or ai.model_or_engine,
                    "timestamp": ai.created_at.isoformat(),
                })
        for ac in ach_rows:
            if ac.earned_at:
                history.append({
                    "type": "Achievement",
                    "title": f"Badge Earned: {ac.badge_name}",
                    "detail": ac.description or "",
                    "timestamp": ac.earned_at.isoformat(),
                })
        for ct in cert_rows:
            if ct.issue_date:
                history.append({
                    "type": "Certificate",
                    "title": ct.title,
                    "detail": f"Certificate ID: {ct.certificate_id}",
                    "timestamp": ct.issue_date.isoformat(),
                })

        history.sort(key=lambda item: item.get("timestamp") or "", reverse=True)
        out["activity_history"] = history
        out["resume_snapshot"] = _safe_resume_dict(stu) if has_resume else None
        out["achievements"] = [
            {
                "badge_name": a.badge_name,
                "badge_icon": a.badge_icon or "",
                "description": a.description or "",
                "earned_at": a.earned_at.isoformat() if a.earned_at else None,
            }
            for a in ach_rows
        ]
        out["certificates"] = [
            {
                "certificate_id": c.certificate_id,
                "title": c.title,
                "domain_or_course": c.domain_or_course or "",
                "issue_date": c.issue_date.isoformat() if c.issue_date else None,
            }
            for c in cert_rows
        ]
        out["test_attempts"] = [
            {
                "test_title": t.test_title or f"Test #{t.test_id}",
                "score": t.score,
                "total_marks": t.total_marks,
                "percentage": t.percentage,
                "passed": bool(t.passed),
                "attempted_at": t.attempted_at.isoformat() if t.attempted_at else None,
            }
            for t in sorted(test_rows, key=lambda x: x.attempted_at or datetime.min, reverse=True)
        ]

    return out


# ---------------- AUTHENTICATION & ADMIN PROFILE ---------------- #

@router.post("/login")
async def admin_login(request: Request, db: Session = Depends(get_db)):
    login_id = None
    password = None
    content_type = (request.headers.get("content-type") or "").lower()

    if "application/json" in content_type:
        body = await request.json()
        login_id = (body.get("username") or body.get("email") or "").strip()
        password = body.get("password") or ""
    else:
        form = await request.form()
        login_id = (form.get("username") or form.get("email") or "").strip()
        password = form.get("password") or ""

    if not login_id or not password:
        raise HTTPException(status_code=422, detail="Username/email and password are required")

    db_admin = (
        db.query(Admin)
        .filter(or_(func.lower(Admin.username) == login_id.lower(), func.lower(Admin.email) == login_id.lower()))
        .first()
    )
    if db_admin is None:
        raise HTTPException(status_code=404, detail="Admin not found")

    if not verify_password(password, db_admin.password):
        raise HTTPException(status_code=401, detail="Invalid Password")

    db_admin.last_login_at = datetime.utcnow()
    db.commit()

    log_platform_activity(
        db,
        actor_role="admin",
        action_type="login",
        description=f"Admin logged in: {db_admin.full_name or db_admin.username}",
        actor_id=db_admin.id,
        actor_name=db_admin.full_name or db_admin.username,
        target_type="admin",
        target_id=db_admin.id,
    )

    access_token = create_access_token(
        data={
            "sub": db_admin.username,
            "role": "admin",
            "admin_id": db_admin.id,
            "email": db_admin.email or db_admin.username,
        }
    )

    return {
        "message": "Admin Login Successful",
        "access_token": access_token,
        "token_type": "bearer",
        "role": "admin",
        "admin": _admin_public_dict(db_admin),
    }


@router.get("/me")
def get_admin_profile(current_admin: Admin = Depends(get_current_admin)):
    return _admin_public_dict(current_admin)


@router.put("/settings/profile")
def update_admin_profile(
    data: AdminProfileUpdate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    current_admin.full_name = data.full_name.strip()
    if data.email is not None:
        current_admin.email = data.email.strip()
    db.commit()
    db.refresh(current_admin)
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description="Updated Admin profile information",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="admin",
        target_id=current_admin.id,
    )
    return {"message": "Admin profile updated", "admin": _admin_public_dict(current_admin)}


@router.put("/settings/password")
def change_admin_password(
    data: AdminPasswordChange,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    if not verify_password(data.current_password, current_admin.password):
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    current_admin.password = hash_password(data.new_password)
    db.commit()
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="account_change",
        description="Admin password changed",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="admin",
        target_id=current_admin.id,
    )
    return {"message": "Admin password updated successfully"}


# ---------------- LEGACY COMPATIBILITY + OVERVIEW KPIs ---------------- #

@router.get("/dashboard")
def admin_dashboard_legacy(
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    total_students = db.query(Student).count()
    total_recruiters = db.query(Recruiter).count()
    return {"total_students": total_students, "total_recruiters": total_recruiters}


@router.get("/overview")
def admin_dashboard_overview(
    range_period: str = Query("6m", alias="range"),
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    t0 = time.perf_counter()
    db.execute(text("SELECT 1"))
    db_latency_ms = round((time.perf_counter() - t0) * 1000, 2)

    students = db.query(Student).all()
    recruiters = db.query(Recruiter).all()
    admins_count = db.query(Admin).count()
    jobs = db.query(Job).all()
    apps = db.query(JobApplication).all()
    shortlisted = db.query(ShortlistedCandidate).all()
    interviews = db.query(Interview).all()

    total_students = len(students)
    total_recruiters = len(recruiters)
    active_students = sum(1 for s in students if (s.account_status or "Active").lower() == "active")
    active_recruiters = sum(1 for r in recruiters if (r.account_status or "Active").lower() == "active")
    total_active_users = active_students + active_recruiters + admins_count

    total_jobs = len(jobs)
    active_jobs = sum(
        1
        for j in jobs
        if (j.is_active is None or int(j.is_active) == 1)
        and (j.approval_status or "Approved").lower() != "rejected"
    )
    pending_job_approvals = sum(1 for j in jobs if (j.approval_status or "Pending").lower() == "pending")
    pending_recruiter_approvals = sum(1 for r in recruiters if (r.verification_status or "Pending").lower() == "pending")

    app_statuses = Counter((a.status or "Pending").strip() for a in apps)
    total_applications = len(apps)
    pending_applications = app_statuses.get("Pending", 0)
    shortlisted_apps = app_statuses.get("Shortlisted", 0)
    selected_candidates = app_statuses.get("Selected", 0)
    rejected_applications = app_statuses.get("Rejected", 0)
    shortlisted_candidates = len(shortlisted) if len(shortlisted) >= shortlisted_apps else shortlisted_apps
    total_interviews = len(interviews)
    successful_placements = selected_candidates  # Strictly from verified Selected applications only

    dt_start, dt_end, gran = _date_window(range_period, start_date, end_date)
    buckets = _build_time_buckets(dt_start, dt_end, gran)
    bucket_idx = {
        b["key"]: {"label": b["label"], "users": 0, "jobs": 0, "applications": 0}
        for b in buckets
    }

    fmt = "%Y-%m-%d" if gran == "day" else "%Y-%m"
    for s in students:
        if s.created_at and dt_start <= s.created_at <= dt_end:
            k = s.created_at.strftime(fmt)
            if k in bucket_idx:
                bucket_idx[k]["users"] += 1
    for r in recruiters:
        if r.created_at and dt_start <= r.created_at <= dt_end:
            k = r.created_at.strftime(fmt)
            if k in bucket_idx:
                bucket_idx[k]["users"] += 1
    for j in jobs:
        if j.created_at and dt_start <= j.created_at <= dt_end:
            k = j.created_at.strftime(fmt)
            if k in bucket_idx:
                bucket_idx[k]["jobs"] += 1
    for a in apps:
        if a.applied_at and dt_start <= a.applied_at <= dt_end:
            k = a.applied_at.strftime(fmt)
            if k in bucket_idx:
                bucket_idx[k]["applications"] += 1

    # Top real companies grouped strictly from `jobs`
    comp_counts = Counter(j.company_name.strip() for j in jobs if j.company_name and j.company_name.strip())
    top_companies = [
        {"company_name": cname, "jobs_count": cnt}
        for cname, cnt in comp_counts.most_common(6)
    ]

    recent_logs = (
        db.query(ActivityLog)
        .order_by(ActivityLog.created_at.desc(), ActivityLog.id.desc())
        .limit(8)
        .all()
    )
    open_tickets = (
        db.query(SupportTicket)
        .filter(SupportTicket.status.in_(["Open", "In Progress"]))
        .count()
    )

    ai_status = _ai_service_status()
    total_db_records = (
        total_students
        + total_recruiters
        + admins_count
        + total_jobs
        + total_applications
        + total_interviews
        + db.query(TestAttempt).count()
        + db.query(ActivityLog).count()
    )

    return {
        "admin": _admin_public_dict(current_admin),
        "kpis": {
            "total_students": total_students,
            "total_recruiters": total_recruiters,
            "total_users": total_students + total_recruiters + admins_count,
            "total_active_users": total_active_users,
            "total_jobs": total_jobs,
            "active_jobs": active_jobs,
            "total_applications": total_applications,
            "pending_applications": pending_applications,
            "shortlisted_candidates": shortlisted_candidates,
            "selected_candidates": selected_candidates,
            "rejected_applications": rejected_applications,
            "total_interviews": total_interviews,
            "successful_placements": successful_placements,
            "pending_recruiter_approvals": pending_recruiter_approvals,
            "pending_job_approvals": pending_job_approvals,
            "open_support_tickets": open_tickets,
        },
        "user_distribution": {
            "students": total_students,
            "recruiters": total_recruiters,
            "admins": admins_count,
            "total": total_students + total_recruiters + admins_count,
        },
        "platform_analytics": [bucket_idx[b["key"]] for b in buckets],
        "top_companies": top_companies,
        "recent_activities": [
            {
                "id": log.id,
                "actor_role": log.actor_role,
                "actor_name": log.actor_name or log.actor_role,
                "action_type": log.action_type,
                "description": log.description,
                "created_at": log.created_at.isoformat() if log.created_at else None,
            }
            for log in recent_logs
        ],
        "system_overview": {
            "database_connected": True,
            "db_latency_ms": db_latency_ms,
            "total_core_records": total_db_records,
            "ai_engine_status": ai_status["provider_status"],
            "open_support_tickets": open_tickets,
        },
    }


# ---------------- STUDENT PERFORMANCE MONITORING ---------------- #

def _load_all_student_activity_maps(db: Session):
    prog_by_stu = defaultdict(list)
    for r in db.query(StudentProgress).all():
        prog_by_stu[r.student_id].append(r)

    ev_prog_by_stu = defaultdict(list)
    for r in db.query(EvProgress).all():
        ev_prog_by_stu[r.student_id].append(r)

    rob_prog_by_stu = defaultdict(list)
    for r in db.query(RoboticsProgress).all():
        rob_prog_by_stu[r.student_id].append(r)

    tests_by_stu = defaultdict(list)
    for r in db.query(TestAttempt).all():
        tests_by_stu[r.student_id].append(r)

    ev_q_by_stu = defaultdict(list)
    for r in db.query(EvQuizAttempt).all():
        ev_q_by_stu[r.student_id].append(r)

    rob_q_by_stu = defaultdict(list)
    for r in db.query(RoboticsQuizAttempt).all():
        rob_q_by_stu[r.student_id].append(r)

    coding_by_stu = defaultdict(list)
    for r in db.query(CodingSubmission).all():
        coding_by_stu[r.student_id].append(r)

    mock_iv_by_stu = defaultdict(list)
    for r in db.query(MockInterviewSession).all():
        mock_iv_by_stu[r.student_id].append(r)

    ai_by_stu = defaultdict(list)
    for r in db.query(AiUsageLog).all():
        if r.student_id:
            ai_by_stu[r.student_id].append(r)

    apps_by_stu = defaultdict(list)
    for r in db.query(JobApplication).all():
        apps_by_stu[r.student_id].append(r)

    sl_by_stu = defaultdict(list)
    for r in db.query(ShortlistedCandidate).all():
        sl_by_stu[r.student_id].append(r)

    iv_by_stu = defaultdict(list)
    for r in db.query(Interview).all():
        iv_by_stu[r.student_id].append(r)

    ach_by_stu = defaultdict(list)
    for r in db.query(Achievement).all():
        ach_by_stu[r.student_id].append(r)

    cert_by_stu = defaultdict(list)
    for r in db.query(PortalCertificate).all():
        cert_by_stu[r.student_id].append(r)

    planner_by_stu = defaultdict(list)
    for r in db.query(StudentPlannerTask).all():
        planner_by_stu[r.student_id].append(r)

    jobs_by_id = {j.id: j for j in db.query(Job).all()}

    return (
        prog_by_stu,
        ev_prog_by_stu,
        rob_prog_by_stu,
        tests_by_stu,
        ev_q_by_stu,
        rob_q_by_stu,
        coding_by_stu,
        mock_iv_by_stu,
        ai_by_stu,
        apps_by_stu,
        sl_by_stu,
        iv_by_stu,
        ach_by_stu,
        cert_by_stu,
        planner_by_stu,
        jobs_by_id,
    )


@router.get("/student-performance")
def list_student_performances(
    search: Optional[str] = Query(None),
    department: Optional[str] = Query(None),
    graduation_year: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    q = db.query(Student)
    if search and search.strip():
        like = f"%{search.strip()}%"
        q = q.filter(or_(Student.full_name.ilike(like), Student.email.ilike(like), Student.college.ilike(like)))
    if department and department.strip():
        q = q.filter(Student.department.ilike(f"%{department.strip()}%"))
    if graduation_year and graduation_year.strip():
        gy = graduation_year.strip()
        q = q.filter(or_(Student.graduation_year.ilike(f"%{gy}%"), Student.year.ilike(f"%{gy}%")))

    total = q.count()
    students = (
        q.order_by(Student.created_at.desc(), Student.id.desc())
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )
    maps = _load_all_student_activity_maps(db)
    (
        prog_m,
        ev_m,
        rob_m,
        test_m,
        ev_q_m,
        rob_q_m,
        cod_m,
        miv_m,
        ai_m,
        app_m,
        sl_m,
        iv_m,
        ach_m,
        cert_m,
        plan_m,
        jobs_by_id,
    ) = maps

    items = [
        _compute_student_performance_bundle(
            s,
            prog_m[s.id],
            ev_m[s.id],
            rob_m[s.id],
            test_m[s.id],
            ev_q_m[s.id],
            rob_q_m[s.id],
            cod_m[s.id],
            miv_m[s.id],
            ai_m[s.id],
            app_m[s.id],
            sl_m[s.id],
            iv_m[s.id],
            ach_m[s.id],
            cert_m[s.id],
            plan_m[s.id],
            jobs_by_id,
            include_history=False,
        )
        for s in students
    ]
    return {"total": total, "page": page, "limit": limit, "students": items}


@router.get("/student-performance/{student_id}")
def get_student_performance_detail(
    student_id: int,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    stu = db.query(Student).filter(Student.id == student_id).first()
    if not stu:
        raise HTTPException(status_code=404, detail="Student not found")

    jobs_by_id = {j.id: j for j in db.query(Job).all()}
    return _compute_student_performance_bundle(
        stu,
        db.query(StudentProgress).filter(StudentProgress.student_id == student_id).all(),
        db.query(EvProgress).filter(EvProgress.student_id == student_id).all(),
        db.query(RoboticsProgress).filter(RoboticsProgress.student_id == student_id).all(),
        db.query(TestAttempt).filter(TestAttempt.student_id == student_id).all(),
        db.query(EvQuizAttempt).filter(EvQuizAttempt.student_id == student_id).all(),
        db.query(RoboticsQuizAttempt).filter(RoboticsQuizAttempt.student_id == student_id).all(),
        db.query(CodingSubmission).filter(CodingSubmission.student_id == student_id).all(),
        db.query(MockInterviewSession).filter(MockInterviewSession.student_id == student_id).all(),
        db.query(AiUsageLog).filter(AiUsageLog.student_id == student_id).all(),
        db.query(JobApplication).filter(JobApplication.student_id == student_id).all(),
        db.query(ShortlistedCandidate).filter(ShortlistedCandidate.student_id == student_id).all(),
        db.query(Interview).filter(Interview.student_id == student_id).all(),
        db.query(Achievement).filter(Achievement.student_id == student_id).all(),
        db.query(PortalCertificate).filter(PortalCertificate.student_id == student_id).all(),
        db.query(StudentPlannerTask).filter(StudentPlannerTask.student_id == student_id).all(),
        jobs_by_id,
        include_history=True,
    )


# ---------------- USER & RECRUITER MANAGEMENT ---------------- #

@router.get("/students")
def get_all_students_legacy(
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    students = db.query(Student).order_by(Student.id.desc()).all()
    return [
        {
            "id": s.id,
            "full_name": s.full_name,
            "email": s.email,
            "phone": s.phone or "",
            "college": s.college or "",
            "department": s.department or "",
            "year": s.year or "",
            "graduation_year": s.graduation_year or "",
            "cgpa": s.cgpa,
            "account_status": s.account_status or "Active",
            "created_at": s.created_at.isoformat() if s.created_at else None,
        }
        for s in students
    ]


@router.get("/users/students")
def list_students_paginated(
    search: Optional[str] = Query(None),
    department: Optional[str] = Query(None),
    graduation_year: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(15, ge=1, le=100),
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    q = db.query(Student)
    if search and search.strip():
        like = f"%{search.strip()}%"
        q = q.filter(or_(Student.full_name.ilike(like), Student.email.ilike(like)))
    if department and department.strip():
        q = q.filter(Student.department.ilike(f"%{department.strip()}%"))
    if graduation_year and graduation_year.strip():
        gy = graduation_year.strip()
        q = q.filter(or_(Student.graduation_year.ilike(f"%{gy}%"), Student.year.ilike(f"%{gy}%")))
    if status and status.strip():
        q = q.filter(func.lower(func.coalesce(Student.account_status, "Active")) == status.strip().lower())

    total = q.count()
    rows = q.order_by(Student.created_at.desc(), Student.id.desc()).offset((page - 1) * limit).limit(limit).all()

    apps_counts = Counter(a.student_id for a in db.query(JobApplication).all())
    test_counts = Counter(t.student_id for t in db.query(TestAttempt).all())

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "students": [
            {
                "id": s.id,
                "full_name": s.full_name,
                "email": s.email,
                "phone": s.phone or "",
                "college": s.college or "",
                "department": s.department or "",
                "year": s.year or "",
                "graduation_year": s.graduation_year or "",
                "cgpa": s.cgpa,
                "skills": _student_skills(s),
                "has_resume": _has_real_resume(s),
                "applications_count": apps_counts.get(s.id, 0),
                "test_attempts_count": test_counts.get(s.id, 0),
                "account_status": s.account_status or "Active",
                "last_login_at": s.last_login_at.isoformat() if s.last_login_at else None,
                "created_at": s.created_at.isoformat() if s.created_at else None,
            }
            for s in rows
        ],
    }


@router.patch("/students/{student_id}/status")
def update_student_status(
    student_id: int,
    data: AccountStatusUpdate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    stu = db.query(Student).filter(Student.id == student_id).first()
    if not stu:
        raise HTTPException(status_code=404, detail="Student not found")
    new_status = data.status.strip().title()
    if new_status not in {"Active", "Suspended", "Inactive"}:
        raise HTTPException(status_code=422, detail="Invalid status; expected Active or Suspended")
    stu.account_status = new_status
    db.commit()
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="account_change",
        description=f"Admin set student {stu.full_name} account status to {new_status}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="student",
        target_id=stu.id,
    )
    return {"message": f"Student account status updated to {new_status}", "status": new_status}


@router.delete("/student/{student_id}")
def delete_student(
    student_id: int,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    stu_name = student.full_name
    db.delete(student)
    db.commit()
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="account_change",
        description=f"Admin deleted student account: {stu_name}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="student",
        target_id=student_id,
    )
    return {"message": "Student deleted successfully"}


@router.get("/recruiters")
def get_all_recruiters_legacy(
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    recruiters = db.query(Recruiter).order_by(Recruiter.id.desc()).all()
    return [
        {
            "id": r.id,
            "company_name": r.company_name,
            "recruiter_name": r.recruiter_name,
            "email": r.email,
            "company_email": r.company_email or r.email,
            "company_location": r.company_location or "",
            "website": r.website or "",
            "verification_status": r.verification_status or "Pending",
            "account_status": r.account_status or "Active",
            "created_at": r.created_at.isoformat() if r.created_at else None,
        }
        for r in recruiters
    ]


@router.get("/recruiters-list")
def list_recruiters_detailed(
    search: Optional[str] = Query(None),
    verification_status: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(15, ge=1, le=100),
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    q = db.query(Recruiter)
    if search and search.strip():
        like = f"%{search.strip()}%"
        q = q.filter(
            or_(
                Recruiter.recruiter_name.ilike(like),
                Recruiter.company_name.ilike(like),
                Recruiter.email.ilike(like),
                Recruiter.company_location.ilike(like),
            )
        )
    if verification_status and verification_status.strip():
        q = q.filter(
            func.lower(func.coalesce(Recruiter.verification_status, "Pending"))
            == verification_status.strip().lower()
        )

    total = q.count()
    recruiters = q.order_by(Recruiter.created_at.desc(), Recruiter.id.desc()).offset((page - 1) * limit).limit(limit).all()

    jobs = db.query(Job).all()
    apps = db.query(JobApplication).all()
    job_recruiter = {j.id: j.recruiter_id for j in jobs}
    jobs_count_map = Counter(j.recruiter_id for j in jobs if j.recruiter_id)
    apps_count_map = Counter()
    selected_count_map = Counter()
    shortlisted_count_map = Counter()
    for a in apps:
        rid = job_recruiter.get(a.job_id)
        if rid:
            apps_count_map[rid] += 1
            if (a.status or "") == "Selected":
                selected_count_map[rid] += 1
            if (a.status or "") == "Shortlisted":
                shortlisted_count_map[rid] += 1

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "recruiters": [
            {
                "id": r.id,
                "recruiter_name": r.recruiter_name,
                "company_name": r.company_name,
                "email": r.email,
                "company_email": r.company_email or r.email,
                "phone": r.phone or "",
                "website": r.website or "",
                "company_location": r.company_location or "",
                "industry": r.industry or "",
                "company_description": r.company_description or "",
                "logo_url": r.logo_url or "",
                "verification_status": r.verification_status or "Pending",
                "account_status": r.account_status or "Active",
                "jobs_posted": jobs_count_map.get(r.id, 0),
                "applications_received": apps_count_map.get(r.id, 0),
                "shortlisted_count": shortlisted_count_map.get(r.id, 0),
                "hired_count": selected_count_map.get(r.id, 0),
                "last_login_at": r.last_login_at.isoformat() if r.last_login_at else None,
                "created_at": r.created_at.isoformat() if r.created_at else None,
            }
            for r in recruiters
        ],
    }


@router.patch("/recruiters/{recruiter_id}/verify")
def verify_recruiter(
    recruiter_id: int,
    data: RecruiterVerificationUpdate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    rec = db.query(Recruiter).filter(Recruiter.id == recruiter_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Recruiter not found")

    vs = data.verification_status.strip().title()
    if vs not in {"Verified", "Approved", "Rejected", "Pending", "Suspended"}:
        raise HTTPException(status_code=422, detail="Invalid verification status")

    if vs == "Approved":
        vs = "Verified"
    rec.verification_status = vs
    if vs == "Suspended":
        rec.account_status = "Suspended"
    elif vs == "Verified":
        rec.account_status = "Active"
    db.commit()

    db.add(
        Notification(
            user_id=rec.id,
            recruiter_id=rec.id,
            recipient_role="recruiter",
            title=f"Recruiter Verification Update: {vs}",
            message=f"Administrator updated your verification status to {vs}." + (f" Note: {data.reason}" if data.reason else ""),
            notification_type="verification",
        )
    )
    db.commit()

    log_platform_activity(
        db,
        actor_role="admin",
        action_type="recruiter_verification",
        description=f"Admin set recruiter {rec.company_name} verification to {vs}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="recruiter",
        target_id=rec.id,
    )
    return {"message": f"Recruiter verification updated to {vs}", "verification_status": vs}


@router.patch("/recruiters/{recruiter_id}/status")
def update_recruiter_account_status(
    recruiter_id: int,
    data: AccountStatusUpdate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    rec = db.query(Recruiter).filter(Recruiter.id == recruiter_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Recruiter not found")
    new_st = data.status.strip().title()
    if new_st not in {"Active", "Suspended", "Inactive"}:
        raise HTTPException(status_code=422, detail="Invalid status")
    rec.account_status = new_st
    db.commit()
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="account_change",
        description=f"Admin set recruiter {rec.company_name} account status to {new_st}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="recruiter",
        target_id=rec.id,
    )
    return {"message": f"Recruiter status updated to {new_st}", "account_status": new_st}


@router.delete("/recruiter/{recruiter_id}")
def delete_recruiter(
    recruiter_id: int,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    recruiter = db.query(Recruiter).filter(Recruiter.id == recruiter_id).first()
    if not recruiter:
        raise HTTPException(status_code=404, detail="Recruiter not found")
    cname = recruiter.company_name
    db.delete(recruiter)
    db.commit()
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="account_change",
        description=f"Admin deleted recruiter account: {cname}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="recruiter",
        target_id=recruiter_id,
    )
    return {"message": "Recruiter deleted successfully"}


# ---------------- JOB MANAGEMENT ---------------- #

@router.get("/jobs")
def list_all_jobs_admin(
    search: Optional[str] = Query(None),
    approval_status: Optional[str] = Query(None),
    job_status: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(15, ge=1, le=100),
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    q = db.query(Job)
    if search and search.strip():
        like = f"%{search.strip()}%"
        q = q.filter(or_(Job.title.ilike(like), Job.company_name.ilike(like), Job.location.ilike(like), Job.required_skills.ilike(like)))
    if approval_status and approval_status.strip():
        q = q.filter(func.lower(func.coalesce(Job.approval_status, "Pending")) == approval_status.strip().lower())
    if job_status and job_status.strip().lower() in {"active", "closed"}:
        want = 1 if job_status.strip().lower() == "active" else 0
        q = q.filter(func.coalesce(Job.is_active, 1) == want)

    total = q.count()
    jobs = q.order_by(Job.created_at.desc(), Job.id.desc()).offset((page - 1) * limit).limit(limit).all()
    app_counts = Counter(a.job_id for a in db.query(JobApplication).all())

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "jobs": [
            {
                "id": j.id,
                "recruiter_id": j.recruiter_id,
                "title": j.title,
                "company_name": j.company_name,
                "job_category": j.job_category or "",
                "required_skills": _parse_json_list(j.required_skills),
                "location": j.location or "",
                "job_type": j.job_type or "",
                "work_mode": j.work_mode or "",
                "salary_package": j.salary_package or "",
                "experience_level": j.experience_level or "",
                "vacancies": int(j.vacancies or 1),
                "description": j.description or "",
                "deadline": j.deadline or "",
                "is_active": int(j.is_active if j.is_active is not None else 1),
                "approval_status": j.approval_status or "Pending",
                "applications_count": app_counts.get(j.id, 0),
                "created_at": j.created_at.isoformat() if j.created_at else None,
            }
            for j in jobs
        ],
    }


@router.patch("/jobs/{job_id}/action")
def moderate_job_admin(
    job_id: int,
    data: AdminJobActionRequest,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    act = data.action.strip().lower()
    if act == "approve":
        job.approval_status = "Approved"
        job.is_active = 1
        msg = f"Job '{job.title}' has been approved."
    elif act == "reject":
        job.approval_status = "Rejected"
        job.is_active = 0
        msg = f"Job '{job.title}' was rejected."
    elif act == "close":
        job.is_active = 0
        msg = f"Job '{job.title}' closed by Administrator."
    elif act == "reopen":
        job.is_active = 1
        if (job.approval_status or "").lower() == "rejected":
            job.approval_status = "Approved"
        msg = f"Job '{job.title}' reopened."
    else:
        raise HTTPException(status_code=422, detail="Invalid action; expected approve, reject, close, or reopen")

    db.commit()

    if job.recruiter_id:
        db.add(
            Notification(
                user_id=job.recruiter_id,
                recruiter_id=job.recruiter_id,
                recipient_role="recruiter",
                related_id=job.id,
                title=f"Job Review Update: {job.title}",
                message=msg + (f" Note: {data.reason}" if data.reason else ""),
                notification_type="job_moderation",
            )
        )
        db.commit()

    log_platform_activity(
        db,
        actor_role="admin",
        action_type="job_approval",
        description=f"Admin action '{act}' on job: {job.title} ({job.company_name})",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="job",
        target_id=job.id,
    )
    return {"message": msg, "approval_status": job.approval_status, "is_active": job.is_active}


@router.put("/jobs/{job_id}")
def edit_job_admin(
    job_id: int,
    data: AdminJobEditRequest,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    if data.title is not None:
        job.title = data.title.strip()
    if data.company_name is not None:
        job.company_name = data.company_name.strip()
    if data.location is not None:
        job.location = data.location.strip()
    if data.salary_package is not None:
        job.salary_package = data.salary_package.strip()
    if data.job_type is not None:
        job.job_type = data.job_type.strip()
    if data.work_mode is not None:
        job.work_mode = data.work_mode.strip()
    if data.experience_level is not None:
        job.experience_level = data.experience_level.strip()
    if data.required_skills is not None:
        job.required_skills = json.dumps(_parse_json_list(data.required_skills))
    if data.deadline is not None:
        job.deadline = data.deadline.strip()
    if data.description is not None:
        job.description = data.description.strip()
    if data.vacancies is not None:
        job.vacancies = data.vacancies

    db.commit()
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description=f"Admin edited job: {job.title}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="job",
        target_id=job.id,
    )
    return {"message": "Job updated successfully"}


@router.delete("/jobs/{job_id}")
def delete_job_admin(
    job_id: int,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    title = job.title
    db.delete(job)
    db.commit()
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description=f"Admin deleted job: {title}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="job",
        target_id=job_id,
    )
    return {"message": "Job deleted successfully"}


# ---------------- APPLICATION MANAGEMENT ---------------- #

@router.get("/applications")
def list_applications_admin(
    job_id: Optional[int] = Query(None),
    company: Optional[str] = Query(None),
    department: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    date_from: Optional[str] = Query(None),
    date_to: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    q = (
        db.query(JobApplication, Job, Student)
        .join(Job, JobApplication.job_id == Job.id)
        .join(Student, JobApplication.student_id == Student.id)
    )
    if job_id:
        q = q.filter(JobApplication.job_id == job_id)
    if company and company.strip():
        q = q.filter(Job.company_name.ilike(f"%{company.strip()}%"))
    if department and department.strip():
        q = q.filter(Student.department.ilike(f"%{department.strip()}%"))
    if status and status.strip():
        q = q.filter(func.lower(func.coalesce(JobApplication.status, "Pending")) == status.strip().lower())
    if date_from and date_from.strip():
        try:
            q = q.filter(JobApplication.applied_at >= datetime.strptime(date_from.strip()[:10], "%Y-%m-%d"))
        except ValueError:
            pass
    if date_to and date_to.strip():
        try:
            q = q.filter(JobApplication.applied_at <= datetime.strptime(date_to.strip()[:10], "%Y-%m-%d").replace(hour=23, minute=59, second=59))
        except ValueError:
            pass
    if search and search.strip():
        like = f"%{search.strip()}%"
        q = q.filter(or_(Student.full_name.ilike(like), Job.title.ilike(like), Job.company_name.ilike(like)))

    total = q.count()
    rows = q.order_by(JobApplication.applied_at.desc(), JobApplication.id.desc()).offset((page - 1) * limit).limit(limit).all()

    iv_by_app = {}
    for iv in db.query(Interview).order_by(Interview.id.desc()).all():
        if iv.application_id and iv.application_id not in iv_by_app:
            iv_by_app[iv.application_id] = iv
        elif (iv.student_id, iv.job_id) not in iv_by_app:
            iv_by_app[(iv.student_id, iv.job_id)] = iv

    items = []
    for ap, jb, stu in rows:
        iv = iv_by_app.get(ap.id) or iv_by_app.get((stu.id, jb.id))
        items.append({
            "id": ap.id,
            "job_id": jb.id,
            "job_title": jb.title,
            "company_name": jb.company_name,
            "student_id": stu.id,
            "student_name": stu.full_name,
            "student_email": stu.email,
            "department": stu.department or "",
            "has_resume": _has_real_resume(stu) or bool(ap.resume_url),
            "resume_url": ap.resume_url or "",
            "status": ap.status or "Pending",
            "interview_status": iv.status if iv else "Not Scheduled",
            "interview_date": iv.interview_date if iv else "",
            "applied_at": ap.applied_at.isoformat() if ap.applied_at else None,
        })

    # Real filter options from DB
    all_jobs = [{"id": j.id, "title": j.title, "company_name": j.company_name} for j in db.query(Job).all()]
    all_companies = sorted({j["company_name"] for j in all_jobs if j["company_name"]})
    all_depts = sorted({s.department for s in db.query(Student).all() if s.department})

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "applications": items,
        "filters": {"jobs": all_jobs, "companies": all_companies, "departments": all_depts},
    }


@router.get("/applications/resumes/{student_id}")
def get_student_resume_html_admin(
    student_id: int,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    stu = db.query(Student).filter(Student.id == student_id).first()
    if not stu:
        raise HTTPException(status_code=404, detail="Student not found")
    if not _has_real_resume(stu):
        raise HTTPException(status_code=404, detail="This student has not uploaded or saved a resume yet")

    rd = _safe_resume_dict(stu)
    return {
        "student_id": stu.id,
        "full_name": stu.full_name,
        "email": stu.email,
        "department": stu.department or "",
        "college": stu.college or "",
        "skills": _student_skills(stu),
        "resume": rd,
    }


# ---------------- ANALYTICS AND REPORTS (12 REAL CHARTS) ---------------- #

@router.get("/analytics")
def get_admin_analytics(
    range_period: str = Query("6m", alias="range"),
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    dt_start, dt_end, gran = _date_window(range_period, start_date, end_date)
    buckets = _build_time_buckets(dt_start, dt_end, gran)
    fmt = "%Y-%m-%d" if gran == "day" else "%Y-%m"

    students = db.query(Student).all()
    recruiters = db.query(Recruiter).all()
    admins_count = db.query(Admin).count()
    jobs = db.query(Job).all()
    apps = db.query(JobApplication).all()
    interviews = db.query(Interview).all()
    test_attempts = db.query(TestAttempt).all()
    progress_rows = db.query(StudentProgress).all()
    coding_rows = db.query(CodingSubmission).all()

    stu_series = {b["key"]: 0 for b in buckets}
    rec_series = {b["key"]: 0 for b in buckets}
    job_series = {b["key"]: 0 for b in buckets}
    app_series = {b["key"]: 0 for b in buckets}

    for s in students:
        if s.created_at and dt_start <= s.created_at <= dt_end:
            k = s.created_at.strftime(fmt)
            if k in stu_series:
                stu_series[k] += 1
    for r in recruiters:
        if r.created_at and dt_start <= r.created_at <= dt_end:
            k = r.created_at.strftime(fmt)
            if k in rec_series:
                rec_series[k] += 1
    for j in jobs:
        if j.created_at and dt_start <= j.created_at <= dt_end:
            k = j.created_at.strftime(fmt)
            if k in job_series:
                job_series[k] += 1
    for a in apps:
        if a.applied_at and dt_start <= a.applied_at <= dt_end:
            k = a.applied_at.strftime(fmt)
            if k in app_series:
                app_series[k] += 1

    dept_counter = Counter((s.department or "Unspecified").strip() for s in students)

    apps_in_window = [
        a for a in apps if not a.applied_at or (dt_start <= a.applied_at <= dt_end)
    ]
    status_counter = Counter((a.status or "Pending").strip() for a in apps_in_window)

    iv_in_window = [
        iv for iv in interviews if not iv.created_at or (dt_start <= iv.created_at <= dt_end)
    ]
    iv_counter = Counter((iv.status or "Scheduled").strip() for iv in iv_in_window)

    skill_counter = Counter()
    for j in jobs:
        for sk in _parse_json_list(j.required_skills):
            skill_counter[sk] += 1

    # Learning progress breakdown from real activity tables
    learning_summary = {
        "completed_modules": sum(1 for p in progress_rows if p.completed),
        "in_progress_modules": sum(1 for p in progress_rows if not p.completed and (p.progress_percent or 0) > 0),
        "passed_tests": sum(1 for t in test_attempts if t.passed),
        "failed_or_retry_tests": sum(1 for t in test_attempts if not t.passed),
        "accepted_coding": sum(1 for c in coding_rows if (c.status or "").lower() == "accepted"),
    }

    # Company-wise hiring statistics strictly from jobs & applications
    job_company = {j.id: j.company_name for j in jobs}
    company_stats = defaultdict(lambda: {"jobs": 0, "applications": 0, "shortlisted": 0, "selected": 0})
    for j in jobs:
        if j.company_name:
            company_stats[j.company_name]["jobs"] += 1
    for a in apps:
        cname = job_company.get(a.job_id)
        if cname:
            company_stats[cname]["applications"] += 1
            if (a.status or "") == "Shortlisted":
                company_stats[cname]["shortlisted"] += 1
            elif (a.status or "") == "Selected":
                company_stats[cname]["selected"] += 1

    company_hiring = [
        {"company": k, **v}
        for k, v in sorted(company_stats.items(), key=lambda kv: (kv[1]["jobs"], kv[1]["applications"]), reverse=True)[:10]
    ]

    return {
        "range": {"start": dt_start.strftime("%Y-%m-%d"), "end": dt_end.strftime("%Y-%m-%d"), "granularity": gran},
        "labels": [b["label"] for b in buckets],
        "monthly_student_registration": [stu_series[b["key"]] for b in buckets],
        "monthly_recruiter_registration": [rec_series[b["key"]] for b in buckets],
        "monthly_job_postings": [job_series[b["key"]] for b in buckets],
        "monthly_applications": [app_series[b["key"]] for b in buckets],
        "user_distribution": {"students": len(students), "recruiters": len(recruiters), "admins": admins_count},
        "department_stats": [{"department": k, "count": v} for k, v in dept_counter.most_common()],
        "placement_statistics": {
            "total_applications": len(apps_in_window),
            "shortlisted": status_counter.get("Shortlisted", 0),
            "interview_stage": status_counter.get("Interview", 0),
            "selected": status_counter.get("Selected", 0),
            "rejected": status_counter.get("Rejected", 0),
        },
        "application_status_distribution": dict(status_counter),
        "most_demanded_skills": [{"skill": k, "count": v} for k, v in skill_counter.most_common(12)],
        "student_learning_progress": learning_summary,
        "interview_statistics": {
            "total": len(iv_in_window),
            "by_status": dict(iv_counter),
        },
        "company_hiring_statistics": company_hiring,
    }


# ---------------- AI CAREER GUIDANCE MONITORING ---------------- #

@router.get("/ai-monitoring")
def get_ai_monitoring(
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    logs = db.query(AiUsageLog).order_by(AiUsageLog.created_at.desc(), AiUsageLog.id.desc()).limit(50).all()
    mock_interviews = db.query(MockInterviewSession).order_by(MockInterviewSession.completed_at.desc()).limit(50).all()
    prefs_count = db.query(StudentStudyPreference).count()
    planner_count = db.query(StudentPlannerTask).count()
    students_map = {s.id: s.full_name for s in db.query(Student).all()}

    feature_counts = Counter(l.feature_type for l in logs)
    return {
        "service_status": _ai_service_status(),
        "metrics": {
            "career_guidance_sessions": feature_counts.get("career_guidance", 0) + prefs_count,
            "resume_analysis_sessions": feature_counts.get("resume_analysis", 0),
            "mock_interview_sessions": feature_counts.get("mock_interview", 0) + len(mock_interviews),
            "skill_recommendation_sessions": feature_counts.get("skill_recommendation", 0),
            "chatbot_sessions": feature_counts.get("chatbot", 0),
            "planner_ai_tasks": planner_count,
            "total_recorded_events": len(logs) + len(mock_interviews),
        },
        "history": [
            {
                "id": l.id,
                "student_id": l.student_id,
                "student_name": students_map.get(l.student_id, "Anonymous Student" if not l.student_id else f"Student #{l.student_id}"),
                "feature_type": l.feature_type,
                "prompt_summary": l.prompt_summary or "",
                "model_or_engine": l.model_or_engine,
                "status": l.status,
                "latency_ms": l.latency_ms,
                "created_at": l.created_at.isoformat() if l.created_at else None,
            }
            for l in logs
        ],
        "mock_interviews": [
            {
                "id": m.id,
                "student_id": m.student_id,
                "student_name": students_map.get(m.student_id, f"Student #{m.student_id}"),
                "category": m.category or "General",
                "questions_count": m.questions_count,
                "overall_score": m.overall_score,
                "completed_at": m.completed_at.isoformat() if m.completed_at else None,
            }
            for m in mock_interviews
        ],
    }


# ---------------- CONTENT MANAGEMENT CRUD ---------------- #

@router.get("/content/overview")
def get_content_overview(
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    tests = db.query(MockTest).all()
    questions = db.query(TestQuestion).order_by(TestQuestion.id.desc()).all()
    coding = db.query(CodingProblem).order_by(CodingProblem.id.desc()).all()
    resources = db.query(LearningResource).order_by(LearningResource.id.desc()).all()

    test_cat_map = {t.id: t.category or t.title for t in tests}
    return {
        "counts": {
            "mock_tests": len(tests),
            "questions": len(questions),
            "coding_problems": len(coding),
            "learning_resources": len(resources),
        },
        "mock_tests": [
            {"id": t.id, "title": t.title, "category": t.category or "General"}
            for t in tests
        ],
        "questions": [
            {
                "id": q.id,
                "test_id": q.test_id,
                "category": test_cat_map.get(q.test_id, "General"),
                "question_text": q.question_text,
                "option_a": q.option_a,
                "option_b": q.option_b,
                "option_c": q.option_c,
                "option_d": q.option_d,
                "correct_option": q.correct_option,
                "explanation": q.explanation or "",
                "topic": q.topic or "",
            }
            for q in questions
        ],
        "coding_problems": [
            {
                "id": c.id,
                "title": c.title,
                "category": c.category or "",
                "difficulty": c.difficulty or "Easy",
                "level": c.level or "",
                "description": c.description or "",
                "sample_input": c.sample_input or "",
                "sample_output": c.sample_output or "",
                "xp_reward": c.xp_reward or 30,
            }
            for c in coding
        ],
        "resources": [
            {
                "id": r.id,
                "title": r.title,
                "domain": r.domain or "",
                "resource_type": r.resource_type,
                "difficulty": r.difficulty or "",
                "description": r.description or "",
                "content_url": r.content_url or "",
                "content_body": r.content_body or "",
                "created_at": r.created_at.isoformat() if r.created_at else None,
            }
            for r in resources
        ],
    }


@router.post("/content/questions")
def create_test_question(
    data: TestQuestionCreate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    test_id = data.test_id
    if not test_id:
        cat = (data.category or "Aptitude").strip()
        mt = db.query(MockTest).filter(MockTest.category.ilike(f"%{cat}%")).first()
        if not mt:
            mt = MockTest(title=f"{cat} Assessment Bank", category=cat, duration_minutes=20, total_questions=0, passing_score=60)
            db.add(mt)
            db.commit()
            db.refresh(mt)
        test_id = mt.id

    q = TestQuestion(
        test_id=test_id,
        question_text=data.question_text.strip(),
        option_a=data.option_a.strip(),
        option_b=data.option_b.strip(),
        option_c=data.option_c.strip(),
        option_d=data.option_d.strip(),
        correct_option=data.correct_option.strip(),
        explanation=(data.explanation or "").strip(),
        topic=(data.topic or "General").strip(),
    )
    db.add(q)
    db.commit()
    db.refresh(q)
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description=f"Added {data.category or 'Assessment'} question #{q.id}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="test_question",
        target_id=q.id,
    )
    return {"message": "Question created successfully", "id": q.id}


@router.put("/content/questions/{question_id}")
def update_test_question(
    question_id: int,
    data: TestQuestionCreate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    q = db.query(TestQuestion).filter(TestQuestion.id == question_id).first()
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")
    q.question_text = data.question_text.strip()
    q.option_a = data.option_a.strip()
    q.option_b = data.option_b.strip()
    q.option_c = data.option_c.strip()
    q.option_d = data.option_d.strip()
    q.correct_option = data.correct_option.strip()
    q.explanation = (data.explanation or "").strip()
    q.topic = (data.topic or q.topic or "General").strip()
    db.commit()
    return {"message": "Question updated successfully"}


@router.delete("/content/questions/{question_id}")
def delete_test_question(
    question_id: int,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    q = db.query(TestQuestion).filter(TestQuestion.id == question_id).first()
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")
    db.delete(q)
    db.commit()
    return {"message": "Question deleted successfully"}


@router.post("/content/coding")
def create_coding_problem(
    data: CodingProblemCreate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    base_slug = re.sub(r"[^a-z0-9]+", "-", data.title.lower()).strip("-") or "problem"
    slug = base_slug
    if db.query(CodingProblem).filter(CodingProblem.slug == slug).first():
        slug = f"{base_slug}-{int(time.time())}"
    cp = CodingProblem(
        title=data.title.strip(),
        slug=slug,
        category=data.category.strip(),
        difficulty=data.difficulty.strip(),
        level=int(data.level or 1),
        description=data.description.strip(),
        input_format=(data.input_format or "").strip(),
        output_format=(data.output_format or "").strip(),
        constraints=(data.constraints or "").strip(),
        sample_input=(data.sample_input or "").strip(),
        sample_output=(data.sample_output or "").strip(),
        hint=(data.hint or "").strip(),
        starter_code=(data.starter_code or "").strip(),
        xp_reward=data.xp_reward,
    )
    db.add(cp)
    db.commit()
    db.refresh(cp)
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description=f"Added coding problem: {cp.title}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="coding_problem",
        target_id=cp.id,
    )
    return {"message": "Coding problem added successfully", "id": cp.id}


@router.put("/content/coding/{problem_id}")
def update_coding_problem(
    problem_id: int,
    data: CodingProblemCreate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    cp = db.query(CodingProblem).filter(CodingProblem.id == problem_id).first()
    if not cp:
        raise HTTPException(status_code=404, detail="Coding problem not found")
    cp.title = data.title.strip()
    cp.category = data.category.strip()
    cp.difficulty = data.difficulty.strip()
    cp.description = data.description.strip()
    cp.sample_input = (data.sample_input or "").strip()
    cp.sample_output = (data.sample_output or "").strip()
    cp.xp_reward = data.xp_reward
    db.commit()
    return {"message": "Coding problem updated successfully"}


@router.delete("/content/coding/{problem_id}")
def delete_coding_problem(
    problem_id: int,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    cp = db.query(CodingProblem).filter(CodingProblem.id == problem_id).first()
    if not cp:
        raise HTTPException(status_code=404, detail="Coding problem not found")
    db.delete(cp)
    db.commit()
    return {"message": "Coding problem deleted successfully"}


@router.post("/content/resources")
def create_learning_resource(
    data: LearningResourceCreate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    res = LearningResource(
        title=data.title.strip(),
        domain=data.domain.strip(),
        resource_type=data.resource_type.strip(),
        difficulty=(data.difficulty or "Beginner").strip(),
        description=(data.description or "").strip(),
        content_url=(data.content_url or "").strip(),
        content_body=(data.content_body or "").strip(),
        created_by_admin_id=current_admin.id,
    )
    db.add(res)
    db.commit()
    db.refresh(res)
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description=f"Added {res.resource_type}: {res.title}",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="learning_resource",
        target_id=res.id,
    )
    return {"message": "Resource added successfully", "id": res.id}


@router.put("/content/resources/{resource_id}")
def update_learning_resource(
    resource_id: int,
    data: LearningResourceCreate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    res = db.query(LearningResource).filter(LearningResource.id == resource_id).first()
    if not res:
        raise HTTPException(status_code=404, detail="Resource not found")
    res.title = data.title.strip()
    res.domain = data.domain.strip()
    res.resource_type = data.resource_type.strip()
    res.difficulty = (data.difficulty or "Beginner").strip()
    res.description = (data.description or "").strip()
    res.content_url = (data.content_url or "").strip()
    res.content_body = (data.content_body or "").strip()
    db.commit()
    return {"message": "Resource updated successfully"}


@router.delete("/content/resources/{resource_id}")
def delete_learning_resource(
    resource_id: int,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    res = db.query(LearningResource).filter(LearningResource.id == resource_id).first()
    if not res:
        raise HTTPException(status_code=404, detail="Resource not found")
    db.delete(res)
    db.commit()
    return {"message": "Resource deleted successfully"}


# ---------------- NOTIFICATIONS, ANNOUNCEMENTS & SUPPORT ---------------- #

@router.get("/notifications")
def list_notifications_history(
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    notifs = db.query(Notification).order_by(Notification.created_at.desc(), Notification.id.desc()).limit(60).all()
    announcements = db.query(Announcement).order_by(Announcement.created_at.desc()).limit(30).all()
    tickets = db.query(SupportTicket).order_by(SupportTicket.created_at.desc()).limit(50).all()
    return {
        "notifications": [
            {
                "id": n.id,
                "user_id": n.user_id,
                "recipient_role": n.recipient_role or "student",
                "title": n.title,
                "message": n.message,
                "notification_type": n.notification_type,
                "is_read": int(n.is_read or 0),
                "created_at": n.created_at.isoformat() if n.created_at else None,
            }
            for n in notifs
        ],
        "announcements": [
            {
                "id": a.id,
                "title": a.title,
                "message": a.message,
                "target_audience": a.target_audience,
                "priority": a.priority,
                "is_active": a.is_active,
                "created_at": a.created_at.isoformat() if a.created_at else None,
            }
            for a in announcements
        ],
        "support_tickets": [
            {
                "id": t.id,
                "user_role": t.user_role,
                "user_id": t.user_id,
                "user_name": t.user_name,
                "user_email": t.user_email or "",
                "subject": t.subject,
                "category": t.category or "General",
                "message": t.message,
                "status": t.status,
                "admin_reply": t.admin_reply or "",
                "created_at": t.created_at.isoformat() if t.created_at else None,
                "updated_at": t.updated_at.isoformat() if t.updated_at else None,
            }
            for t in tickets
        ],
    }


@router.post("/notifications/send")
def send_admin_notification(
    data: AdminNotificationSend,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    sent = 0
    tr = data.target_role.strip().lower()
    if tr == "all_students":
        for s in db.query(Student).all():
            db.add(Notification(user_id=s.id, recipient_role="student", title=data.title.strip(), message=data.message.strip(), notification_type=data.notification_type))
            sent += 1
    elif tr == "all_recruiters":
        for r in db.query(Recruiter).all():
            db.add(Notification(user_id=r.id, recruiter_id=r.id, recipient_role="recruiter", title=data.title.strip(), message=data.message.strip(), notification_type=data.notification_type))
            sent += 1
    elif tr == "student" and data.target_id:
        stu = db.query(Student).filter(Student.id == data.target_id).first()
        if not stu:
            raise HTTPException(status_code=404, detail="Target student not found")
        db.add(Notification(user_id=stu.id, recipient_role="student", title=data.title.strip(), message=data.message.strip(), notification_type=data.notification_type))
        sent = 1
    elif tr == "recruiter" and data.target_id:
        rec = db.query(Recruiter).filter(Recruiter.id == data.target_id).first()
        if not rec:
            raise HTTPException(status_code=404, detail="Target recruiter not found")
        db.add(Notification(user_id=rec.id, recruiter_id=rec.id, recipient_role="recruiter", title=data.title.strip(), message=data.message.strip(), notification_type=data.notification_type))
        sent = 1
    else:
        raise HTTPException(status_code=422, detail="Specify valid target_role (all_students, all_recruiters, student, recruiter) and target_id if individual")

    db.commit()
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description=f"Sent notification '{data.title}' to {sent} recipient(s) [{tr}]",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
    )
    return {"message": f"Notification sent to {sent} user(s)", "count": sent}


@router.post("/announcements")
def publish_announcement(
    data: AnnouncementCreate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    ann = Announcement(
        admin_id=current_admin.id,
        title=data.title.strip(),
        message=data.message.strip(),
        target_audience=data.target_audience.strip().lower(),
        priority=data.priority.strip().lower(),
        is_active=1,
    )
    db.add(ann)
    db.commit()
    db.refresh(ann)

    # Also deliver to intended recipients in notifications table
    aud = ann.target_audience
    if aud in {"all", "students"}:
        for s in db.query(Student).all():
            db.add(Notification(user_id=s.id, recipient_role="student", related_id=ann.id, title=f"[Announcement] {ann.title}", message=ann.message, notification_type="announcement"))
    if aud in {"all", "recruiters"}:
        for r in db.query(Recruiter).all():
            db.add(Notification(user_id=r.id, recruiter_id=r.id, recipient_role="recruiter", related_id=ann.id, title=f"[Announcement] {ann.title}", message=ann.message, notification_type="announcement"))
    db.commit()

    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description=f"Published announcement: {ann.title} ({ann.target_audience})",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="announcement",
        target_id=ann.id,
    )
    return {"message": "Announcement published", "id": ann.id}


@router.delete("/announcements/{ann_id}")
def delete_announcement(
    ann_id: int,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    ann = db.query(Announcement).filter(Announcement.id == ann_id).first()
    if not ann:
        raise HTTPException(status_code=404, detail="Announcement not found")
    db.delete(ann)
    db.commit()
    return {"message": "Announcement deleted"}


@router.post("/support")
def submit_support_ticket(data: SupportTicketCreate, db: Session = Depends(get_db)):
    """Public/User endpoint so students/recruiters or admin tests can log real support requests."""
    t = SupportTicket(
        user_role=data.user_role.strip(),
        user_id=data.user_id,
        user_name=data.user_name.strip(),
        user_email=(data.user_email or "").strip(),
        subject=data.subject.strip(),
        category=(data.category or "General").strip(),
        message=data.message.strip(),
        status="Open",
    )
    db.add(t)
    db.commit()
    db.refresh(t)
    return {"message": "Support ticket submitted", "id": t.id}


@router.patch("/support/{ticket_id}")
def update_support_ticket(
    ticket_id: int,
    data: SupportTicketUpdate,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    t = db.query(SupportTicket).filter(SupportTicket.id == ticket_id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Support ticket not found")
    t.status = data.status.strip()
    reply_text = (data.admin_reply or "").strip()
    if data.admin_reply is not None:
        t.admin_reply = reply_text
    t.resolved_by_admin_id = current_admin.id
    t.updated_at = datetime.utcnow()
    db.commit()

    email_sent = False
    email_note = "No reply text or recipient email provided"
    if reply_text and t.user_email:
        email_sent, email_note = send_portal_email(
            to_email=t.user_email,
            subject=f"Re: {t.subject} — VP Career Guidance Support",
            body=(
                f"Hi {t.user_name},\n\n"
                f"{reply_text}\n\n"
                f"Status: {t.status}\n"
                "Regards,\nVP Career Guidance Admin Team"
            ),
            reply_to="vino.k112007@gmail.com",
        )

    if t.user_id and t.user_role in {"student", "recruiter"} and reply_text:
        db.add(
            Notification(
                user_id=t.user_id,
                recruiter_id=t.user_id if t.user_role == "recruiter" else None,
                recipient_role=t.user_role,
                related_id=t.id,
                title=f"Support Reply: {t.subject}",
                message=reply_text,
                notification_type="support_reply",
            )
        )
        db.commit()

    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description=f"Updated support ticket #{t.id} ({t.subject}) -> {t.status}" + (f" [emailed {t.user_email}]" if email_sent else ""),
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
        target_type="support_ticket",
        target_id=t.id,
    )
    return {
        "message": f"Support ticket updated & emailed to {t.user_email}" if email_sent else "Support ticket updated",
        "status": t.status,
        "email_sent": email_sent,
        "email_note": email_note,
    }


# ---------------- ACTIVITY LOGS & BACKUP EXPORT ---------------- #

@router.get("/activity-logs")
def get_activity_logs(
    actor_role: Optional[str] = Query(None),
    action_type: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(25, ge=1, le=100),
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    q = db.query(ActivityLog)
    if actor_role and actor_role.strip():
        q = q.filter(func.lower(ActivityLog.actor_role) == actor_role.strip().lower())
    if action_type and action_type.strip():
        q = q.filter(func.lower(ActivityLog.action_type) == action_type.strip().lower())
    if search and search.strip():
        like = f"%{search.strip()}%"
        q = q.filter(or_(ActivityLog.description.ilike(like), ActivityLog.actor_name.ilike(like)))

    total = q.count()
    rows = q.order_by(ActivityLog.created_at.desc(), ActivityLog.id.desc()).offset((page - 1) * limit).limit(limit).all()
    return {
        "total": total,
        "page": page,
        "limit": limit,
        "logs": [
            {
                "id": l.id,
                "actor_role": l.actor_role,
                "actor_id": l.actor_id,
                "actor_name": l.actor_name or "",
                "action_type": l.action_type,
                "target_type": l.target_type or "",
                "target_id": l.target_id,
                "description": l.description,
                "created_at": l.created_at.isoformat() if l.created_at else None,
            }
            for l in rows
        ],
    }


@router.get("/backup/export")
def export_real_database_snapshot(
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """Export an anonymized-safe real JSON snapshot of core platform entities."""
    snapshot = {
        "exported_at": datetime.utcnow().isoformat(),
        "exported_by": current_admin.username,
        "counts": {
            "students": db.query(Student).count(),
            "recruiters": db.query(Recruiter).count(),
            "jobs": db.query(Job).count(),
            "applications": db.query(JobApplication).count(),
            "interviews": db.query(Interview).count(),
            "test_attempts": db.query(TestAttempt).count(),
            "activity_logs": db.query(ActivityLog).count(),
        },
        "students": [
            {"id": s.id, "full_name": s.full_name, "email": s.email, "department": s.department, "year": s.year, "account_status": s.account_status, "created_at": s.created_at.isoformat() if s.created_at else None}
            for s in db.query(Student).all()
        ],
        "recruiters": [
            {"id": r.id, "company_name": r.company_name, "recruiter_name": r.recruiter_name, "email": r.email, "verification_status": r.verification_status, "account_status": r.account_status}
            for r in db.query(Recruiter).all()
        ],
        "jobs": [
            {"id": j.id, "title": j.title, "company_name": j.company_name, "location": j.location, "is_active": j.is_active, "approval_status": j.approval_status}
            for j in db.query(Job).all()
        ],
        "applications": [
            {"id": a.id, "job_id": a.job_id, "student_id": a.student_id, "status": a.status, "applied_at": a.applied_at.isoformat() if a.applied_at else None}
            for a in db.query(JobApplication).all()
        ],
    }
    log_platform_activity(
        db,
        actor_role="admin",
        action_type="admin_action",
        description="Exported MySQL platform backup snapshot (JSON)",
        actor_id=current_admin.id,
        actor_name=current_admin.full_name or current_admin.username,
    )
    return JSONResponse(
        content=snapshot,
        headers={"Content-Disposition": f'attachment; filename="vp_career_backup_{datetime.utcnow().strftime("%Y%m%d_%H%M%S")}.json"'},
    )
