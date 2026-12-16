from datetime import datetime, timedelta
import html
import json
import os
from pathlib import Path
from typing import Optional, List
from collections import Counter

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Request, Query
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import SessionLocal, engine
from app.models.recruiter import (
    Recruiter,
    Job,
    JobApplication,
    ShortlistedCandidate,
    Interview,
    RecruiterMessage,
    Notification,
    ensure_recruiter_schema,
)
from app.models.student import Student
from app.models.admin import log_platform_activity
from app.schemas.recruiter import (
    RecruiterCreate,
    RecruiterResponse,
    CompanyProfileUpdate,
    JobCreate,
    JobUpdate,
    JobStatusUpdate,
    ApplicationStatusUpdate,
    ShortlistCreate,
    InterviewCreate,
    InterviewUpdate,
    RecruiterMessageCreate,
    RecruiterProfileSettingsUpdate,
    PasswordChangeRequest,
    NotificationPrefsUpdate,
)
from app.utils.security import hash_password, verify_password
from app.utils.jwt import create_access_token, decode_token_payload

endpoints = APIRouter()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/recruiter/login")

FRONTEND_DIR = Path(__file__).resolve().parent.parent.parent.parent / "frontend"
LOGO_UPLOAD_DIR = FRONTEND_DIR / "assets" / "uploads" / "logos"
LOGO_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def _parse_json_list(raw) -> List[str]:
    if raw is None:
        return []
    if isinstance(raw, list):
        return [str(x).strip() for x in raw if str(x).strip()]
    s = str(raw).strip()
    if not s:
        return []
    if s.startswith("["):
        try:
            arr = json.loads(s)
            if isinstance(arr, list):
                return [str(x).strip() for x in arr if str(x).strip()]
        except Exception:
            pass
    return [x.strip() for x in s.split(",") if x.strip()]


def _serialize_skills(val) -> str:
    items = _parse_json_list(val)
    return json.dumps(items)


def _has_student_resume(student: Student) -> bool:
    raw = (student.resume_data or "").strip()
    if not raw:
        return False
    try:
        resume = json.loads(raw)
    except (TypeError, ValueError):
        return bool(raw)

    def contains_content(value) -> bool:
        if isinstance(value, dict):
            return any(contains_content(item) for key, item in value.items() if key != "template")
        if isinstance(value, list):
            return any(contains_content(item) for item in value)
        return bool(str(value).strip()) if value is not None else False

    return contains_content(resume)


def _create_notification(
    db: Session,
    *,
    user_id: int,
    title: str,
    message: str,
    notification_type: str = "general",
    recipient_role: str = "student",
    recruiter_id: Optional[int] = None,
    related_id: Optional[int] = None,
):
    notif = Notification(
        user_id=user_id,
        recipient_role=recipient_role,
        recruiter_id=recruiter_id,
        related_id=related_id,
        title=title[:200],
        message=message,
        notification_type=notification_type,
        is_read=0,
        created_at=datetime.utcnow(),
    )
    db.add(notif)


def _student_skills(student: Student) -> List[str]:
    skills = _parse_json_list(student.skills)
    if not skills and student.resume_data:
        try:
            rd = json.loads(student.resume_data)
            if isinstance(rd, dict):
                skills = _parse_json_list(rd.get("skills"))
        except Exception:
            pass
    return skills


def _student_projects(student: Student) -> List[str]:
    projs = _parse_json_list(student.projects_summary)
    if not projs and student.resume_data:
        try:
            rd = json.loads(student.resume_data)
            if isinstance(rd, dict) and isinstance(rd.get("projects"), list):
                for p in rd["projects"]:
                    if isinstance(p, dict):
                        t = p.get("title") or p.get("name")
                        if t:
                            projs.append(str(t))
                    elif p:
                        projs.append(str(p))
        except Exception:
            pass
    return projs


def _student_public_dict(student: Student, shortlisted_job_ids: Optional[List[int]] = None) -> dict:
    return {
        "id": student.id,
        "full_name": student.full_name,
        "email": student.email,
        "phone": student.phone or "",
        "college": student.college or "",
        "department": student.department or "",
        "year": student.year or "",
        "semester": student.semester or "",
        "preferred_domain": student.preferred_domain or "",
        "skill_level": student.skill_level or "",
        "career_goal": student.career_goal or "",
        "xp": student.xp or 0,
        "streak": student.streak or 0,
        "placement_score": float(student.placement_score or 0.0),
        "bio": student.bio or "",
        "github_url": student.github_url or "",
        "linkedin_url": student.linkedin_url or "",
        "skills": _student_skills(student),
        "projects": _student_projects(student),
        "cgpa": student.cgpa,
        "graduation_year": student.graduation_year or "",
        "experience": student.experience or "",
        "avatar_url": student.avatar_url or "",
        "has_resume": _has_student_resume(student),
        "shortlisted_job_ids": shortlisted_job_ids or [],
        "created_at": student.created_at.isoformat() if student.created_at else None,
    }


def _recruiter_public_dict(r: Recruiter) -> dict:
    prefs = {"new_applications": True, "interview_updates": True, "messages": True, "weekly_digest": True}
    if r.notification_prefs:
        try:
            loaded = json.loads(r.notification_prefs)
            if isinstance(loaded, dict):
                prefs.update(loaded)
        except Exception:
            pass
    return {
        "id": r.id,
        "company_name": r.company_name,
        "recruiter_name": r.recruiter_name,
        "email": r.email,
        "phone": r.phone or "",
        "company_location": r.company_location or "",
        "website": r.website or "",
        "logo_url": r.logo_url or "",
        "industry": r.industry or "",
        "company_description": r.company_description or "",
        "company_email": r.company_email or r.email,
        "notification_prefs": prefs,
        "created_at": r.created_at.isoformat() if r.created_at else None,
    }


def _job_public_dict(job: Job, app_count: int = 0) -> dict:
    return {
        "id": job.id,
        "recruiter_id": job.recruiter_id,
        "company_name": job.company_name,
        "title": job.title,
        "job_category": job.job_category or "",
        "location": job.location or "",
        "salary_package": job.salary_package or "",
        "job_type": job.job_type or "",
        "work_mode": job.work_mode or "",
        "vacancies": job.vacancies or 1,
        "experience_level": job.experience_level or "",
        "description": job.description or "",
        "required_skills": _parse_json_list(job.required_skills),
        "eligibility_criteria": job.eligibility_criteria or "",
        "qualification": job.qualification or job.eligibility_criteria or "",
        "deadline": job.deadline or "",
        "is_active": int(job.is_active if job.is_active is not None else 1),
        "status_label": "Active" if (job.is_active is None or int(job.is_active) == 1) else "Closed",
        "application_count": app_count,
        "created_at": job.created_at.isoformat() if job.created_at else None,
    }


def get_current_recruiter(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> Recruiter:
    payload = decode_token_payload(token)
    role = payload.get("role")
    if role != "recruiter":
        raise HTTPException(status_code=403, detail="Recruiter access required")
    email = payload.get("sub")
    recruiter_id = payload.get("recruiter_id")
    recruiter = (
        db.query(Recruiter).filter(Recruiter.id == recruiter_id).first()
        if recruiter_id
        else db.query(Recruiter).filter(Recruiter.email == email).first()
    )
    if recruiter is None:
        raise HTTPException(status_code=404, detail="Recruiter not found")
    return recruiter


# ---------------- REGISTER & LOGIN ---------------- #


@endpoints.post("/register", response_model=RecruiterResponse)
def register_recruiter(recruiter: RecruiterCreate, db: Session = Depends(get_db)):
    existing = db.query(Recruiter).filter(Recruiter.email == recruiter.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_recruiter = Recruiter(
        company_name=recruiter.company_name.strip(),
        recruiter_name=recruiter.recruiter_name.strip(),
        email=recruiter.email.strip().lower(),
        phone=(recruiter.phone or "").strip() or None,
        password=hash_password(recruiter.password),
        company_location=(recruiter.company_location or "").strip(),
        company_email=recruiter.email.strip().lower(),
        created_at=datetime.utcnow(),
    )
    db.add(new_recruiter)
    db.commit()
    db.refresh(new_recruiter)

    _create_notification(
        db,
        user_id=new_recruiter.id,
        recruiter_id=new_recruiter.id,
        recipient_role="recruiter",
        title="Welcome to VP Career Recruiter Hub!",
        message=f"Your recruiter account for {new_recruiter.company_name} is ready. Complete your company profile and publish your first opening.",
        notification_type="system",
    )
    db.commit()
    log_platform_activity(
        db,
        actor_role="recruiter",
        action_type="registration",
        description=f"Recruiter {new_recruiter.company_name} ({new_recruiter.recruiter_name}) registered",
        actor_id=new_recruiter.id,
        actor_name=new_recruiter.company_name,
        target_type="recruiter",
        target_id=new_recruiter.id,
    )
    return new_recruiter


@endpoints.post("/login")
async def login_recruiter(request: Request, db: Session = Depends(get_db)):
    username = None
    password = None
    content_type = (request.headers.get("content-type") or "").lower()

    if "application/json" in content_type:
        body = await request.json()
        username = (body.get("username") or body.get("email") or "").strip().lower()
        password = body.get("password") or ""
    else:
        form = await request.form()
        username = (form.get("username") or form.get("email") or "").strip().lower()
        password = form.get("password") or ""

    if not username or not password:
        raise HTTPException(status_code=422, detail="Email and password are required")

    db_recruiter = db.query(Recruiter).filter(Recruiter.email == username).first()
    if db_recruiter is None:
        raise HTTPException(status_code=404, detail="Recruiter not found")

    if not verify_password(password, db_recruiter.password):
        raise HTTPException(status_code=401, detail="Invalid Password")

    if (db_recruiter.account_status or "Active").lower() != "active":
        raise HTTPException(status_code=403, detail="Account has been deactivated by Administrator")

    db_recruiter.last_login_at = datetime.utcnow()
    db.commit()
    log_platform_activity(
        db,
        actor_role="recruiter",
        action_type="login",
        description=f"Recruiter logged in: {db_recruiter.company_name}",
        actor_id=db_recruiter.id,
        actor_name=db_recruiter.company_name,
        target_type="recruiter",
        target_id=db_recruiter.id,
    )

    access_token = create_access_token(
        data={"sub": db_recruiter.email, "role": "recruiter", "recruiter_id": db_recruiter.id}
    )

    return {
        "message": "Login Successful",
        "access_token": access_token,
        "token_type": "bearer",
        "role": "recruiter",
        "recruiter": _recruiter_public_dict(db_recruiter),
    }


# ---------------- PROFILE & COMPANY ---------------- #


@endpoints.get("/profile")
@endpoints.get("/me")
def get_profile(current_recruiter: Recruiter = Depends(get_current_recruiter)):
    return _recruiter_public_dict(current_recruiter)


@endpoints.put("/company")
def update_company_profile(
    data: CompanyProfileUpdate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    current_recruiter.company_name = data.company_name.strip()
    current_recruiter.industry = (data.industry or "").strip()
    current_recruiter.company_description = (data.company_description or "").strip()
    current_recruiter.website = (data.website or "").strip()
    current_recruiter.company_location = (data.company_location or "").strip()
    current_recruiter.company_email = (data.company_email or current_recruiter.email).strip()
    if data.logo_url is not None:
        current_recruiter.logo_url = data.logo_url.strip()

    db.commit()
    db.refresh(current_recruiter)
    return {"message": "Company profile updated successfully", "recruiter": _recruiter_public_dict(current_recruiter)}


@endpoints.post("/company/logo")
async def upload_company_logo(
    file: UploadFile = File(...),
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    ext = os.path.splitext(file.filename or "")[1].lower()
    if ext not in {".png", ".jpg", ".jpeg", ".webp", ".svg"}:
        raise HTTPException(status_code=400, detail="Allowed logo formats: PNG, JPG, JPEG, WEBP, SVG")

    content = await file.read()
    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Logo file size must be under 5 MB")

    LOGO_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    safe_name = f"company_{current_recruiter.id}_{int(datetime.utcnow().timestamp())}{ext}"
    target = LOGO_UPLOAD_DIR / safe_name
    target.write_bytes(content)

    logo_rel = f"assets/uploads/logos/{safe_name}"
    current_recruiter.logo_url = logo_rel
    db.commit()
    db.refresh(current_recruiter)
    return {"message": "Company logo uploaded", "logo_url": logo_rel, "recruiter": _recruiter_public_dict(current_recruiter)}


# ---------------- SETTINGS & PASSWORD ---------------- #


@endpoints.put("/settings/profile")
@endpoints.put("/update")
def update_recruiter_settings_profile(
    data: RecruiterProfileSettingsUpdate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    if data.email != current_recruiter.email:
        conflict = db.query(Recruiter).filter(
            Recruiter.email == data.email,
            Recruiter.id != current_recruiter.id,
        ).first()
        if conflict:
            raise HTTPException(status_code=400, detail="Email is already used by another recruiter")

    current_recruiter.recruiter_name = data.recruiter_name.strip()
    current_recruiter.email = data.email.strip().lower()
    current_recruiter.phone = (data.phone or "").strip() or None
    current_recruiter.company_location = (data.company_location or "").strip()
    db.commit()
    db.refresh(current_recruiter)
    return {"message": "Profile updated successfully", "recruiter": _recruiter_public_dict(current_recruiter)}


@endpoints.put("/settings/password")
def change_password(
    data: PasswordChangeRequest,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    if not verify_password(data.current_password, current_recruiter.password):
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    current_recruiter.password = hash_password(data.new_password)
    db.commit()
    return {"message": "Password changed successfully"}


@endpoints.put("/settings/preferences")
def update_preferences(
    data: NotificationPrefsUpdate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    current_recruiter.notification_prefs = json.dumps(data.prefs)
    db.commit()
    return {"message": "Preferences saved", "notification_prefs": data.prefs}


@endpoints.delete("/delete")
def delete_recruiter(
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    db.delete(current_recruiter)
    db.commit()
    return {"message": "Recruiter account deleted successfully"}


# ---------------- DASHBOARD OVERVIEW SUMMARY (REAL DB DATA) ---------------- #


@endpoints.get("/dashboard/summary")
def get_dashboard_summary(
    range_period: str = Query("6m", alias="range"),
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    rid = current_recruiter.id
    jobs = db.query(Job).filter(Job.recruiter_id == rid).order_by(Job.created_at.desc()).all()
    job_ids = [j.id for j in jobs]

    total_jobs = len(jobs)
    active_jobs = sum(1 for j in jobs if j.is_active is None or int(j.is_active) == 1)

    apps = []
    if job_ids:
        apps = (
            db.query(JobApplication, Job, Student)
            .join(Job, JobApplication.job_id == Job.id)
            .join(Student, JobApplication.student_id == Student.id)
            .filter(Job.recruiter_id == rid)
            .order_by(JobApplication.applied_at.desc())
            .all()
        )

    status_counts = Counter()
    app_count_by_job = Counter()
    for app_obj, job_obj, _ in apps:
        st = (app_obj.status or "Pending").strip()
        status_counts[st] += 1
        app_count_by_job[job_obj.id] += 1

    shortlist_rows = db.query(ShortlistedCandidate).filter(ShortlistedCandidate.recruiter_id == rid).all()
    shortlisted_count = len(shortlist_rows)
    shortlisted_applications = status_counts.get("Shortlisted", 0)

    today = datetime.utcnow().date().isoformat()
    interviews = (
        db.query(Interview, Student, Job)
        .join(Student, Interview.student_id == Student.id)
        .outerjoin(Job, Interview.job_id == Job.id)
        .filter(
            Interview.recruiter_id == rid,
            Interview.interview_date >= today,
            func.lower(Interview.status).in_(["scheduled", "rescheduled"]),
        )
        .order_by(Interview.interview_date.asc(), Interview.interview_time.asc())
        .all()
    )

    interviews_scheduled = len(interviews)
    selected_count = status_counts.get("Selected", 0)
    rejected_count = status_counts.get("Rejected", 0)
    pending_count = status_counts.get("Pending", 0)
    in_progress_count = pending_count + status_counts.get("Reviewed", 0) + status_counts.get("Interview", 0)

    total_apps = len(apps)
    denom = total_apps if total_apps > 0 else 1

    recent_jobs = [_job_public_dict(j, app_count_by_job.get(j.id, 0)) for j in jobs[:5]]

    recent_applications = []
    for app_obj, job_obj, stu in apps[:6]:
        recent_applications.append({
            "id": app_obj.id,
            "job_id": job_obj.id,
            "job_title": job_obj.title,
            "student_id": stu.id,
            "student_name": stu.full_name,
            "email": stu.email,
            "college": stu.college or "",
            "department": stu.department or "",
            "year": stu.year or "",
            "skills": _student_skills(stu),
            "status": app_obj.status or "Pending",
            "applied_at": app_obj.applied_at.isoformat() if app_obj.applied_at else None,
            "has_resume": _has_student_resume(stu),
        })

    upcoming_interviews = []
    for iv, stu, job_obj in interviews[:6]:
        upcoming_interviews.append({
            "id": iv.id,
            "student_id": stu.id,
            "student_name": stu.full_name,
            "job_id": iv.job_id,
            "job_title": job_obj.title if job_obj else "General Position",
            "interview_date": iv.interview_date,
            "interview_time": iv.interview_time,
            "mode": iv.mode,
            "meeting_link": iv.meeting_link or "",
            "venue": iv.venue or "",
            "round_name": iv.round_name,
            "status": iv.status,
        })

    # Monthly trend for last 6 months strictly from DB dates
    now = datetime.utcnow()
    month_buckets = []
    for i in range(5, -1, -1):
        y = now.year
        m = now.month - i
        while m <= 0:
            m += 12
            y -= 1
        label = datetime(y, m, 1).strftime("%b")
        ym = f"{y:04d}-{m:02d}"
        month_buckets.append({"ym": ym, "label": label, "applications": 0, "shortlisted": 0, "hired": 0})

    bucket_map = {b["ym"]: b for b in month_buckets}
    for app_obj, _, _ in apps:
        if app_obj.applied_at:
            ym = app_obj.applied_at.strftime("%Y-%m")
            if ym in bucket_map:
                bucket_map[ym]["applications"] += 1
                if (app_obj.status or "") in {"Shortlisted", "Interview", "Selected"}:
                    bucket_map[ym]["shortlisted"] += 1
                if (app_obj.status or "") == "Selected":
                    bucket_map[ym]["hired"] += 1

    unread_messages = (
        db.query(RecruiterMessage)
        .filter(
            RecruiterMessage.recruiter_id == rid,
            RecruiterMessage.sender_role == "student",
            RecruiterMessage.is_read == 0,
        )
        .count()
    )
    unread_notifications = (
        db.query(Notification)
        .filter(
            Notification.recipient_role == "recruiter",
            Notification.recruiter_id == rid,
            Notification.is_read == 0,
        )
        .count()
    )

    return {
        "recruiter": _recruiter_public_dict(current_recruiter),
        "kpis": {
            "total_jobs": total_jobs,
            "active_jobs": active_jobs,
            "total_applications": total_apps,
            "pending_applications": pending_count,
            "shortlisted_candidates": shortlisted_count,
            "interviews_scheduled": interviews_scheduled,
            "selected_candidates": selected_count,
            "rejected_applications": rejected_count,
        },
        "application_status": {
            "total": total_apps,
            "shortlisted": shortlisted_applications,
            "rejected": rejected_count,
            "in_progress": in_progress_count,
            "selected": selected_count,
            "shortlisted_pct": round((shortlisted_applications / denom) * 100) if total_apps else 0,
            "rejected_pct": round((rejected_count / denom) * 100) if total_apps else 0,
            "in_progress_pct": round((in_progress_count / denom) * 100) if total_apps else 0,
            "selected_pct": round((selected_count / denom) * 100) if total_apps else 0,
        },
        "recent_jobs": recent_jobs,
        "recent_applications": recent_applications,
        "upcoming_interviews": upcoming_interviews,
        "monthly_analytics": month_buckets,
        "unread_messages": unread_messages,
        "unread_notifications": unread_notifications,
    }


# ---------------- JOBS CRUD (OWNERSHIP SCOPED) ---------------- #


@endpoints.get("/jobs")
def list_jobs(
    search: str = "",
    status: str = "all",
    work_mode: str = "",
    job_type: str = "",
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    q = db.query(Job).filter(Job.recruiter_id == current_recruiter.id)
    if status == "active":
        q = q.filter(Job.is_active == 1)
    elif status == "closed":
        q = q.filter(Job.is_active == 0)
    if work_mode:
        q = q.filter(func.lower(Job.work_mode) == work_mode.lower())
    if job_type:
        q = q.filter(func.lower(Job.job_type) == job_type.lower())

    jobs = q.order_by(Job.created_at.desc()).all()
    if search.strip():
        needle = search.strip().lower()
        jobs = [
            j for j in jobs
            if needle in (j.title or "").lower()
            or needle in (j.location or "").lower()
            or needle in (j.required_skills or "").lower()
            or needle in (j.job_category or "").lower()
        ]

    counts = dict(
        db.query(JobApplication.job_id, func.count(JobApplication.id))
        .group_by(JobApplication.job_id)
        .all()
    )
    return {"jobs": [_job_public_dict(j, counts.get(j.id, 0)) for j in jobs]}


@endpoints.post("/jobs")
def create_job(
    data: JobCreate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    job = Job(
        recruiter_id=current_recruiter.id,
        company_name=(data.company_name or current_recruiter.company_name).strip(),
        title=data.title.strip(),
        job_category=(data.job_category or "Engineering").strip(),
        location=data.location.strip(),
        salary_package=(data.salary_package or "").strip(),
        job_type=data.job_type.strip(),
        work_mode=data.work_mode.strip(),
        vacancies=data.vacancies,
        experience_level=(data.experience_level or "Freshers").strip(),
        description=data.description.strip(),
        required_skills=_serialize_skills(data.required_skills),
        eligibility_criteria=(data.qualification or "").strip(),
        qualification=(data.qualification or "").strip(),
        deadline=(data.deadline or "").strip(),
        is_active=1,
        approval_status="Pending",
        created_at=datetime.utcnow(),
    )
    db.add(job)
    db.commit()
    db.refresh(job)

    _create_notification(
        db,
        user_id=current_recruiter.id,
        recruiter_id=current_recruiter.id,
        recipient_role="recruiter",
        related_id=job.id,
        title=f"Job Published: {job.title}",
        message=f"Opening in {job.location} ({job.work_mode}) has been submitted for admin review.",
        notification_type="job_posted",
    )
    db.commit()
    log_platform_activity(
        db,
        actor_role="recruiter",
        action_type="job_posted",
        description=f"New job posted: {job.title} ({job.company_name})",
        actor_id=current_recruiter.id,
        actor_name=current_recruiter.company_name,
        target_type="job",
        target_id=job.id,
    )
    return {"message": "Job published successfully", "job": _job_public_dict(job, 0)}


@endpoints.put("/jobs/{job_id}")
def update_job(
    job_id: int,
    data: JobUpdate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    job = db.query(Job).filter(Job.id == job_id, Job.recruiter_id == current_recruiter.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    if data.title is not None:
        job.title = data.title.strip()
    if data.description is not None:
        job.description = data.description.strip()
    if data.company_name is not None:
        job.company_name = data.company_name.strip()
    if data.job_category is not None:
        job.job_category = data.job_category.strip()
    if data.required_skills is not None:
        job.required_skills = _serialize_skills(data.required_skills)
    if data.qualification is not None:
        job.qualification = data.qualification.strip()
        job.eligibility_criteria = data.qualification.strip()
    if data.experience_level is not None:
        job.experience_level = data.experience_level.strip()
    if data.salary_package is not None:
        job.salary_package = data.salary_package.strip()
    if data.location is not None:
        job.location = data.location.strip()
    if data.job_type is not None:
        job.job_type = data.job_type.strip()
    if data.vacancies is not None:
        job.vacancies = data.vacancies
    if data.deadline is not None:
        job.deadline = data.deadline.strip()
    if data.work_mode is not None:
        job.work_mode = data.work_mode.strip()
    if data.is_active is not None:
        job.is_active = data.is_active

    db.commit()
    db.refresh(job)
    cnt = db.query(JobApplication).filter(JobApplication.job_id == job.id).count()
    return {"message": "Job updated successfully", "job": _job_public_dict(job, cnt)}


@endpoints.patch("/jobs/{job_id}/status")
def toggle_job_status(
    job_id: int,
    data: JobStatusUpdate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    job = db.query(Job).filter(Job.id == job_id, Job.recruiter_id == current_recruiter.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    job.is_active = data.is_active
    db.commit()
    db.refresh(job)
    cnt = db.query(JobApplication).filter(JobApplication.job_id == job.id).count()
    return {"message": f"Job marked {'Active' if data.is_active == 1 else 'Closed'}", "job": _job_public_dict(job, cnt)}


@endpoints.delete("/jobs/{job_id}")
def delete_job(
    job_id: int,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    job = db.query(Job).filter(Job.id == job_id, Job.recruiter_id == current_recruiter.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    db.delete(job)
    db.commit()
    return {"message": "Job deleted successfully"}


# ---------------- FIND CANDIDATES (REAL STUDENTS FROM DB) ---------------- #


@endpoints.get("/candidates")
def search_candidates(
    name: str = "",
    skills: str = "",
    education: str = "",
    department: str = "",
    graduation_year: str = "",
    min_cgpa: Optional[float] = None,
    experience: str = "",
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    students = db.query(Student).order_by(Student.placement_score.desc(), Student.id.desc()).all()
    shortlists = db.query(ShortlistedCandidate).filter(
        ShortlistedCandidate.recruiter_id == current_recruiter.id
    ).all()
    shortlist_map = {}
    for s in shortlists:
        shortlist_map.setdefault(s.student_id, []).append(s.job_id or 0)

    results = []
    for stu in students:
        stu_dict = _student_public_dict(stu, shortlist_map.get(stu.id, []))
        if name.strip() and name.strip().lower() not in (stu.full_name or "").lower():
            continue
        if education.strip():
            ed = f"{stu.college or ''} {stu.year or ''} {stu.department or ''}".lower()
            if education.strip().lower() not in ed:
                continue
        if department.strip() and department.strip().lower() not in (stu.department or "").lower():
            continue
        if graduation_year.strip():
            gy = f"{stu.graduation_year or ''} {stu.year or ''}".lower()
            if graduation_year.strip().lower() not in gy:
                continue
        if min_cgpa is not None:
            if stu.cgpa is None or stu.cgpa < min_cgpa:
                continue
        if experience.strip() and experience.strip().lower() not in (stu.experience or "").lower():
            continue
        if skills.strip():
            wanted = [w.strip().lower() for w in skills.split(",") if w.strip()]
            blob = " ".join(stu_dict["skills"]).lower() + " " + (stu.preferred_domain or "").lower() + " " + (stu.bio or "").lower()
            if not all(w in blob for w in wanted):
                continue
        results.append(stu_dict)

    return {"candidates": results}


@endpoints.get("/candidates/{student_id}")
def get_candidate_detail(
    student_id: int,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    stu = db.query(Student).filter(Student.id == student_id).first()
    if not stu:
        raise HTTPException(status_code=404, detail="Candidate not found")
    shortlists = db.query(ShortlistedCandidate).filter(
        ShortlistedCandidate.recruiter_id == current_recruiter.id,
        ShortlistedCandidate.student_id == stu.id,
    ).all()
    data = _student_public_dict(stu, [s.job_id or 0 for s in shortlists])
    data["applications"] = [
        {
            "id": a.id,
            "job_id": j.id,
            "job_title": j.title,
            "status": a.status,
            "applied_at": a.applied_at.isoformat() if a.applied_at else None,
        }
        for a, j in db.query(JobApplication, Job)
        .join(Job, JobApplication.job_id == Job.id)
        .filter(JobApplication.student_id == stu.id, Job.recruiter_id == current_recruiter.id)
        .all()
    ]
    return {"candidate": data}


# ---------------- STUDENT APPLICATIONS ---------------- #


@endpoints.get("/applications")
def list_applications(
    job_id: Optional[int] = None,
    status: str = "",
    search: str = "",
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    q = (
        db.query(JobApplication, Job, Student)
        .join(Job, JobApplication.job_id == Job.id)
        .join(Student, JobApplication.student_id == Student.id)
        .filter(Job.recruiter_id == current_recruiter.id)
    )
    if job_id:
        q = q.filter(Job.id == job_id)
    if status and status.lower() != "all":
        q = q.filter(func.lower(JobApplication.status) == status.lower())

    rows = q.order_by(JobApplication.applied_at.desc()).all()
    apps_out = []
    for app_obj, job_obj, stu in rows:
        skills = _student_skills(stu)
        if search.strip():
            needle = search.strip().lower()
            blob = f"{stu.full_name} {stu.email} {job_obj.title} {' '.join(skills)} {stu.college or ''}".lower()
            if needle not in blob:
                continue
        apps_out.append({
            "id": app_obj.id,
            "job_id": job_obj.id,
            "job_title": job_obj.title,
            "company_name": job_obj.company_name,
            "student_id": stu.id,
            "student_name": stu.full_name,
            "email": stu.email,
            "phone": stu.phone or "",
            "college": stu.college or "",
            "department": stu.department or "",
            "year": stu.year or "",
            "cgpa": stu.cgpa,
            "skills": skills,
            "projects": _student_projects(stu),
            "placement_score": float(stu.placement_score or 0.0),
            "match_percentage": float(app_obj.match_percentage or 0.0),
            "status": app_obj.status or "Pending",
            "cover_note": app_obj.cover_note or "",
            "resume_url": app_obj.resume_url or "",
            "has_resume": _has_student_resume(stu),
            "applied_at": app_obj.applied_at.isoformat() if app_obj.applied_at else None,
        })
    return {"applications": apps_out}


@endpoints.patch("/applications/{app_id}/status")
def update_application_status(
    app_id: int,
    data: ApplicationStatusUpdate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    row = (
        db.query(JobApplication, Job, Student)
        .join(Job, JobApplication.job_id == Job.id)
        .join(Student, JobApplication.student_id == Student.id)
        .filter(JobApplication.id == app_id, Job.recruiter_id == current_recruiter.id)
        .first()
    )
    if not row:
        raise HTTPException(status_code=404, detail="Application not found")

    app_obj, job_obj, stu = row
    valid_statuses = {"Pending", "Reviewed", "Shortlisted", "Interview", "Selected", "Rejected"}
    new_status = data.status.strip()
    if new_status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid status. Allowed: {sorted(valid_statuses)}")

    app_obj.status = new_status
    app_obj.updated_at = datetime.utcnow()

    if new_status == "Shortlisted":
        app_obj.shortlisted_at = datetime.utcnow()
        existing_sl = db.query(ShortlistedCandidate).filter(
            ShortlistedCandidate.recruiter_id == current_recruiter.id,
            ShortlistedCandidate.student_id == stu.id,
            ShortlistedCandidate.job_id == job_obj.id,
        ).first()
        if not existing_sl:
            db.add(ShortlistedCandidate(
                recruiter_id=current_recruiter.id,
                student_id=stu.id,
                job_id=job_obj.id,
                application_id=app_obj.id,
                interview_status="Pending Schedule",
                notes=data.notes or "",
                shortlisted_at=datetime.utcnow(),
            ))
    elif new_status in {"Selected", "Rejected"}:
        sl = db.query(ShortlistedCandidate).filter(
            ShortlistedCandidate.recruiter_id == current_recruiter.id,
            ShortlistedCandidate.student_id == stu.id,
            ShortlistedCandidate.job_id == job_obj.id,
        ).first()
        if sl:
            sl.interview_status = new_status

    _create_notification(
        db,
        user_id=stu.id,
        recipient_role="student",
        recruiter_id=current_recruiter.id,
        related_id=app_obj.id,
        title=f"Application Update: {job_obj.title}",
        message=f"{current_recruiter.company_name} updated your application status to {new_status}.",
        notification_type="application_status",
    )
    _create_notification(
        db,
        user_id=current_recruiter.id,
        recruiter_id=current_recruiter.id,
        recipient_role="recruiter",
        related_id=app_obj.id,
        title=f"Status Updated: {stu.full_name} → {new_status}",
        message=f"Application for {job_obj.title} is now marked as {new_status}.",
        notification_type="application_status",
    )

    db.commit()
    return {"message": f"Application updated to {new_status}", "status": new_status}


# ---------------- RESUME MANAGEMENT & DOWNLOAD ---------------- #


@endpoints.get("/resumes")
def list_resumes(
    search: str = "",
    job_id: Optional[int] = None,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    students = db.query(Student).filter(Student.resume_data.isnot(None)).order_by(Student.placement_score.desc(), Student.id.desc()).all()
    app_map = {}
    app_rows = (
        db.query(JobApplication, Job)
        .join(Job, JobApplication.job_id == Job.id)
        .filter(Job.recruiter_id == current_recruiter.id)
        .all()
    )
    for app_obj, job_obj in app_rows:
        if job_id and job_obj.id != job_id:
            continue
        app_map.setdefault(app_obj.student_id, []).append({
            "application_id": app_obj.id,
            "job_id": job_obj.id,
            "job_title": job_obj.title,
            "status": app_obj.status,
            "resume_url": app_obj.resume_url or "",
        })

    out = []
    for stu in students:
        if job_id and stu.id not in app_map:
            continue
        if not _has_student_resume(stu):
            continue
        skills = _student_skills(stu)
        if search.strip():
            needle = search.strip().lower()
            blob = f"{stu.full_name} {stu.email} {stu.department or ''} {' '.join(skills)}".lower()
            if needle not in blob:
                continue
        out.append({
            "student_id": stu.id,
            "student_name": stu.full_name,
            "email": stu.email,
            "college": stu.college or "",
            "department": stu.department or "",
            "year": stu.year or "",
            "cgpa": stu.cgpa,
            "skills": skills,
            "projects": _student_projects(stu),
            "placement_score": float(stu.placement_score or 0.0),
            "github_url": stu.github_url or "",
            "linkedin_url": stu.linkedin_url or "",
            "bio": stu.bio or "",
            "has_saved_resume": True,
            "applications": app_map.get(stu.id, []),
        })
    return {"resumes": out}


@endpoints.get("/resumes/{student_id}/download")
def download_student_resume(
    student_id: int,
    token: Optional[str] = Query(None),
    request: Request = None,
    db: Session = Depends(get_db),
):
    auth_header = request.headers.get("authorization") if request else None
    raw_token = None
    if auth_header and auth_header.startswith("Bearer "):
        raw_token = auth_header.split(" ", 1)[1].strip()
    elif token:
        raw_token = token
    if not raw_token:
        raise HTTPException(status_code=401, detail="Authentication token required")

    payload = decode_token_payload(raw_token)
    if payload.get("role") != "recruiter":
        raise HTTPException(status_code=403, detail="Recruiter access required")
    recruiter_id = payload.get("recruiter_id")
    current_recruiter = (
        db.query(Recruiter).filter(Recruiter.id == recruiter_id).first()
        if recruiter_id
        else db.query(Recruiter).filter(Recruiter.email == payload.get("sub")).first()
    )
    if not current_recruiter:
        raise HTTPException(status_code=404, detail="Recruiter not found")

    stu = db.query(Student).filter(Student.id == student_id).first()
    if not stu:
        raise HTTPException(status_code=404, detail="Student not found")
    if not _has_student_resume(stu):
        raise HTTPException(status_code=404, detail="This student has not saved a resume")

    skills_html = "".join(f"<span class='tag'>{html.escape(s)}</span>" for s in _student_skills(stu))
    projects_html = "".join(f"<li>{html.escape(p)}</li>" for p in _student_projects(stu))
    sections = []
    if stu.bio or stu.career_goal:
        sections.append(
            f"<h2>Profile Summary</h2><p>{html.escape(stu.bio or stu.career_goal)}</p>"
        )
    if skills_html:
        sections.append(f"<h2>Technical Skills</h2><div>{skills_html}</div>")
    if stu.college or stu.department or stu.year or stu.cgpa is not None:
        sections.append(
            "<h2>Education</h2><p>"
            f"<strong>College:</strong> {html.escape(stu.college or 'Not provided')}<br/>"
            f"<strong>Department:</strong> {html.escape(stu.department or 'Not provided')}<br/>"
            f"<strong>Year:</strong> {html.escape(stu.year or 'Not provided')}<br/>"
            f"<strong>CGPA:</strong> {html.escape(str(stu.cgpa) if stu.cgpa is not None else 'Not provided')}"
            "</p>"
        )
    if projects_html:
        sections.append(f"<h2>Projects</h2><ul>{projects_html}</ul>")

    doc = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>{html.escape(stu.full_name)} - Candidate Resume</title>
<style>
  body {{ font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 36px; line-height: 1.55; }}
  .head {{ border-bottom: 2px solid #2563eb; padding-bottom: 14px; margin-bottom: 18px; }}
  h1 {{ margin: 0 0 6px; font-size: 26px; color: #0f172a; }}
  .meta {{ color: #475569; font-size: 14px; }}
  h2 {{ font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; color: #1d4ed8; margin: 20px 0 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; }}
  .tag {{ display: inline-block; padding: 3px 10px; margin: 3px 6px 3px 0; border-radius: 999px; background: #eff6ff; border: 1px solid #bfdbfe; font-size: 13px; color: #1e40af; }}
</style>
</head>
<body>
  <div class="head">
    <h1>{html.escape(stu.full_name)}</h1>
    <div class="meta">{html.escape(stu.email)}{f" &bull; {html.escape(stu.phone)}" if stu.phone else ""}</div>
    <div class="meta">{html.escape(stu.preferred_domain or '')}</div>
  </div>
  {''.join(sections)}
</body>
</html>"""
    filename = "".join(ch if ch.isalnum() else "_" for ch in stu.full_name) + "_Resume.html"
    return HTMLResponse(
        content=doc,
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


# ---------------- SHORTLISTED CANDIDATES ---------------- #


@endpoints.get("/shortlisted")
def list_shortlisted(
    job_id: Optional[int] = None,
    interview_status: str = "",
    search: str = "",
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    q = (
        db.query(ShortlistedCandidate, Student, Job)
        .join(Student, ShortlistedCandidate.student_id == Student.id)
        .outerjoin(Job, ShortlistedCandidate.job_id == Job.id)
        .filter(ShortlistedCandidate.recruiter_id == current_recruiter.id)
    )
    if job_id:
        q = q.filter(ShortlistedCandidate.job_id == job_id)
    if interview_status and interview_status.lower() != "all":
        q = q.filter(func.lower(ShortlistedCandidate.interview_status) == interview_status.lower())

    rows = q.order_by(ShortlistedCandidate.shortlisted_at.desc()).all()
    out = []
    for sl, stu, job_obj in rows:
        if search.strip():
            needle = search.strip().lower()
            blob = f"{stu.full_name} {stu.email} {job_obj.title if job_obj else ''} {' '.join(_student_skills(stu))}".lower()
            if needle not in blob:
                continue
        latest_iv = (
            db.query(Interview)
            .filter(
                Interview.recruiter_id == current_recruiter.id,
                Interview.student_id == stu.id,
            )
            .order_by(Interview.created_at.desc())
            .first()
        )
        out.append({
            "id": sl.id,
            "student_id": stu.id,
            "student_name": stu.full_name,
            "email": stu.email,
            "phone": stu.phone or "",
            "college": stu.college or "",
            "department": stu.department or "",
            "year": stu.year or "",
            "cgpa": stu.cgpa,
            "skills": _student_skills(stu),
            "placement_score": float(stu.placement_score or 0.0),
            "job_id": sl.job_id,
            "job_title": job_obj.title if job_obj else "Talent Pool Shortlist",
            "application_id": sl.application_id,
            "interview_status": latest_iv.status if latest_iv else (sl.interview_status or "Pending Schedule"),
            "notes": sl.notes or "",
            "has_resume": _has_student_resume(stu),
            "shortlisted_at": sl.shortlisted_at.isoformat() if sl.shortlisted_at else None,
        })
    return {"shortlisted": out}


@endpoints.post("/shortlisted")
def shortlist_candidate(
    data: ShortlistCreate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    stu = db.query(Student).filter(Student.id == data.student_id).first()
    if not stu:
        raise HTTPException(status_code=404, detail="Student not found")

    job_obj = None
    app_obj = None
    if data.application_id:
        application_row = (
            db.query(JobApplication, Job)
            .join(Job, JobApplication.job_id == Job.id)
            .filter(
                JobApplication.id == data.application_id,
                Job.recruiter_id == current_recruiter.id,
            )
            .first()
        )
        if not application_row:
            raise HTTPException(status_code=404, detail="Application not found")
        app_obj, application_job = application_row
        if app_obj.student_id != stu.id:
            raise HTTPException(status_code=400, detail="Application does not belong to this student")
        if data.job_id and data.job_id != application_job.id:
            raise HTTPException(status_code=400, detail="Application does not belong to this job")
        job_obj = application_job

    if data.job_id:
        requested_job = db.query(Job).filter(
            Job.id == data.job_id,
            Job.recruiter_id == current_recruiter.id,
        ).first()
        if not requested_job:
            raise HTTPException(status_code=404, detail="Job not found")
        job_obj = requested_job

    existing = db.query(ShortlistedCandidate).filter(
        ShortlistedCandidate.recruiter_id == current_recruiter.id,
        ShortlistedCandidate.student_id == stu.id,
        ShortlistedCandidate.job_id == (job_obj.id if job_obj else None),
    ).first()

    if existing:
        if data.notes:
            existing.notes = data.notes
        db.commit()
        return {"message": f"{stu.full_name} is already shortlisted", "id": existing.id}

    if app_obj:
        app_obj.status = "Shortlisted"
        app_obj.shortlisted_at = datetime.utcnow()

    sl = ShortlistedCandidate(
        recruiter_id=current_recruiter.id,
        student_id=stu.id,
        job_id=job_obj.id if job_obj else None,
        application_id=data.application_id,
        interview_status="Pending Schedule",
        notes=(data.notes or "").strip(),
        shortlisted_at=datetime.utcnow(),
    )
    db.add(sl)

    pos = job_obj.title if job_obj else "Talent Pipeline"
    _create_notification(
        db,
        user_id=stu.id,
        recipient_role="student",
        recruiter_id=current_recruiter.id,
        title=f"You were Shortlisted by {current_recruiter.company_name}!",
        message=f"Congratulations! {current_recruiter.company_name} shortlisted your profile for {pos}.",
        notification_type="shortlisted",
    )
    _create_notification(
        db,
        user_id=current_recruiter.id,
        recruiter_id=current_recruiter.id,
        recipient_role="recruiter",
        title=f"Candidate Shortlisted: {stu.full_name}",
        message=f"{stu.full_name} ({stu.department or 'Engineering'}) added to Shortlisted for {pos}.",
        notification_type="shortlisted",
    )
    db.commit()
    db.refresh(sl)
    return {"message": f"{stu.full_name} shortlisted successfully", "id": sl.id}


@endpoints.delete("/shortlisted/{shortlist_id}")
def remove_shortlisted(
    shortlist_id: int,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    sl = db.query(ShortlistedCandidate).filter(
        ShortlistedCandidate.id == shortlist_id,
        ShortlistedCandidate.recruiter_id == current_recruiter.id,
    ).first()
    if not sl:
        raise HTTPException(status_code=404, detail="Shortlist entry not found")
    db.delete(sl)
    db.commit()
    return {"message": "Candidate removed from shortlist"}


# ---------------- INTERVIEW MANAGEMENT ---------------- #


@endpoints.get("/interviews")
def list_interviews(
    status: str = "",
    mode: str = "",
    search: str = "",
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    q = (
        db.query(Interview, Student, Job)
        .join(Student, Interview.student_id == Student.id)
        .outerjoin(Job, Interview.job_id == Job.id)
        .filter(Interview.recruiter_id == current_recruiter.id)
    )
    if status and status.lower() != "all":
        q = q.filter(func.lower(Interview.status) == status.lower())
    if mode and mode.lower() != "all":
        q = q.filter(func.lower(Interview.mode) == mode.lower())

    rows = q.order_by(Interview.interview_date.asc(), Interview.interview_time.asc()).all()
    out = []
    for iv, stu, job_obj in rows:
        if search.strip():
            needle = search.strip().lower()
            blob = f"{stu.full_name} {job_obj.title if job_obj else ''} {iv.round_name} {iv.venue or ''}".lower()
            if needle not in blob:
                continue
        out.append({
            "id": iv.id,
            "student_id": stu.id,
            "student_name": stu.full_name,
            "student_email": stu.email,
            "job_id": iv.job_id,
            "job_title": job_obj.title if job_obj else "General Role",
            "application_id": iv.application_id,
            "interview_date": iv.interview_date,
            "interview_time": iv.interview_time,
            "mode": iv.mode,
            "meeting_link": iv.meeting_link or "",
            "venue": iv.venue or "",
            "round_name": iv.round_name,
            "status": iv.status,
            "notes": iv.notes or "",
            "created_at": iv.created_at.isoformat() if iv.created_at else None,
        })
    return {"interviews": out}


@endpoints.post("/interviews")
def schedule_interview(
    data: InterviewCreate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    stu = db.query(Student).filter(Student.id == data.student_id).first()
    if not stu:
        raise HTTPException(status_code=404, detail="Student not found")

    job_obj = None
    if data.job_id:
        job_obj = db.query(Job).filter(Job.id == data.job_id, Job.recruiter_id == current_recruiter.id).first()
        if not job_obj:
            raise HTTPException(status_code=404, detail="Job not found")

    app_obj = None
    if data.application_id:
        application_row = (
            db.query(JobApplication, Job)
            .join(Job, JobApplication.job_id == Job.id)
            .filter(
                JobApplication.id == data.application_id,
                Job.recruiter_id == current_recruiter.id,
            )
            .first()
        )
        if not application_row:
            raise HTTPException(status_code=404, detail="Application not found")
        app_obj, application_job = application_row
        if app_obj.student_id != stu.id:
            raise HTTPException(status_code=400, detail="Application does not belong to this student")
        if job_obj and job_obj.id != application_job.id:
            raise HTTPException(status_code=400, detail="Application does not belong to this job")
        job_obj = application_job

    iv = Interview(
        recruiter_id=current_recruiter.id,
        student_id=stu.id,
        job_id=job_obj.id if job_obj else None,
        application_id=data.application_id,
        interview_date=data.interview_date.strip(),
        interview_time=data.interview_time.strip(),
        mode=data.mode.strip(),
        meeting_link=(data.meeting_link or "").strip(),
        venue=(data.venue or "").strip(),
        round_name=data.round_name.strip(),
        status=data.status.strip(),
        notes=(data.notes or "").strip(),
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow(),
    )
    db.add(iv)

    if app_obj:
        app_obj.status = "Interview"
        app_obj.updated_at = datetime.utcnow()

    sl = db.query(ShortlistedCandidate).filter(
        ShortlistedCandidate.recruiter_id == current_recruiter.id,
        ShortlistedCandidate.student_id == stu.id,
        ShortlistedCandidate.job_id == (job_obj.id if job_obj else None),
    ).first()
    if sl:
        sl.interview_status = data.status.strip()

    role_name = job_obj.title if job_obj else "Open Role"
    place = data.meeting_link if data.mode.lower() == "online" else (data.venue or "Company Campus")
    _create_notification(
        db,
        user_id=stu.id,
        recipient_role="student",
        recruiter_id=current_recruiter.id,
        title=f"Interview Scheduled: {current_recruiter.company_name}",
        message=f"{data.round_name} for {role_name} on {data.interview_date} at {data.interview_time} ({data.mode}: {place}).",
        notification_type="interview",
    )
    _create_notification(
        db,
        user_id=current_recruiter.id,
        recruiter_id=current_recruiter.id,
        recipient_role="recruiter",
        title=f"Interview Scheduled: {stu.full_name}",
        message=f"{data.round_name} for {role_name} set on {data.interview_date} at {data.interview_time} ({data.mode}).",
        notification_type="interview",
    )

    db.commit()
    db.refresh(iv)
    return {"message": "Interview scheduled and student notified", "interview_id": iv.id}


@endpoints.patch("/interviews/{interview_id}")
def update_interview(
    interview_id: int,
    data: InterviewUpdate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    iv = db.query(Interview).filter(
        Interview.id == interview_id,
        Interview.recruiter_id == current_recruiter.id,
    ).first()
    if not iv:
        raise HTTPException(status_code=404, detail="Interview not found")

    for field in ["interview_date", "interview_time", "mode", "meeting_link", "venue", "round_name", "status", "notes"]:
        val = getattr(data, field)
        if val is not None:
            setattr(iv, field, val.strip() if isinstance(val, str) else val)
    iv.updated_at = datetime.utcnow()

    if data.status:
        sl = db.query(ShortlistedCandidate).filter(
            ShortlistedCandidate.recruiter_id == current_recruiter.id,
            ShortlistedCandidate.student_id == iv.student_id,
            ShortlistedCandidate.job_id == iv.job_id,
        ).first()
        if sl:
            sl.interview_status = data.status.strip()
        if iv.application_id and data.status.strip() in {"Selected", "Rejected"}:
            app_obj = (
                db.query(JobApplication)
                .join(Job, JobApplication.job_id == Job.id)
                .filter(
                    JobApplication.id == iv.application_id,
                    Job.recruiter_id == current_recruiter.id,
                    JobApplication.student_id == iv.student_id,
                )
                .first()
            )
            if app_obj:
                app_obj.status = data.status.strip()

    stu = db.query(Student).filter(Student.id == iv.student_id).first()
    if stu:
        _create_notification(
            db,
            user_id=stu.id,
            recipient_role="student",
            recruiter_id=current_recruiter.id,
            related_id=iv.id,
            title=f"Interview Update: {current_recruiter.company_name}",
            message=f"Your {iv.round_name} on {iv.interview_date} at {iv.interview_time} is now marked as {iv.status}.",
            notification_type="interview",
        )
    db.commit()
    return {"message": "Interview updated successfully"}


# ---------------- MESSAGES & NOTIFICATIONS ---------------- #


@endpoints.get("/messages/threads")
def list_message_threads(
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    rid = current_recruiter.id
    msgs = (
        db.query(RecruiterMessage, Student)
        .join(Student, RecruiterMessage.student_id == Student.id)
        .filter(RecruiterMessage.recruiter_id == rid)
        .order_by(RecruiterMessage.created_at.desc())
        .all()
    )
    threads = {}
    for m, stu in msgs:
        if stu.id not in threads:
            threads[stu.id] = {
                "student_id": stu.id,
                "student_name": stu.full_name,
                "email": stu.email,
                "department": stu.department or "",
                "last_message": m.body,
                "last_sender": m.sender_role,
                "last_at": m.created_at.isoformat() if m.created_at else None,
                "unread_count": 0,
            }
        if m.sender_role == "student" and m.is_read == 0:
            threads[stu.id]["unread_count"] += 1

    all_students = [
        {"id": s.id, "full_name": s.full_name, "email": s.email, "department": s.department or ""}
        for s in db.query(Student).order_by(Student.full_name.asc()).all()
    ]
    return {"threads": list(threads.values()), "students": all_students}


@endpoints.get("/messages/{student_id}")
def get_conversation(
    student_id: int,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    stu = db.query(Student).filter(Student.id == student_id).first()
    if not stu:
        raise HTTPException(status_code=404, detail="Student not found")

    msgs = (
        db.query(RecruiterMessage)
        .filter(
            RecruiterMessage.recruiter_id == current_recruiter.id,
            RecruiterMessage.student_id == student_id,
        )
        .order_by(RecruiterMessage.created_at.asc())
        .all()
    )
    changed = False
    for m in msgs:
        if m.sender_role == "student" and m.is_read == 0:
            m.is_read = 1
            changed = True
    if changed:
        db.commit()

    return {
        "student": {"id": stu.id, "full_name": stu.full_name, "email": stu.email, "department": stu.department or "", "college": stu.college or ""},
        "messages": [
            {
                "id": m.id,
                "sender_role": m.sender_role,
                "subject": m.subject or "",
                "body": m.body,
                "is_read": m.is_read,
                "created_at": m.created_at.isoformat() if m.created_at else None,
            }
            for m in msgs
        ],
    }


@endpoints.post("/messages")
def send_message(
    data: RecruiterMessageCreate,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    stu = db.query(Student).filter(Student.id == data.student_id).first()
    if not stu:
        raise HTTPException(status_code=404, detail="Student not found")

    msg = RecruiterMessage(
        recruiter_id=current_recruiter.id,
        student_id=stu.id,
        sender_role="recruiter",
        subject=(data.subject or "Recruiter Message").strip(),
        body=data.body.strip(),
        is_read=0,
        created_at=datetime.utcnow(),
    )
    db.add(msg)
    _create_notification(
        db,
        user_id=stu.id,
        recipient_role="student",
        recruiter_id=current_recruiter.id,
        title=f"New Message from {current_recruiter.company_name}",
        message=data.body.strip()[:180],
        notification_type="message",
    )
    db.commit()
    db.refresh(msg)
    return {
        "message": "Message sent",
        "data": {
            "id": msg.id,
            "sender_role": msg.sender_role,
            "subject": msg.subject,
            "body": msg.body,
            "created_at": msg.created_at.isoformat() if msg.created_at else None,
        },
    }


@endpoints.get("/notifications")
def list_notifications(
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(Notification)
        .filter(
            Notification.recipient_role == "recruiter",
            Notification.recruiter_id == current_recruiter.id,
        )
        .order_by(Notification.created_at.desc())
        .limit(60)
        .all()
    )
    unread = sum(1 for n in rows if not n.is_read)
    return {
        "unread_count": unread,
        "notifications": [
            {
                "id": n.id,
                "title": n.title,
                "message": n.message,
                "notification_type": n.notification_type or "general",
                "is_read": int(n.is_read or 0),
                "related_id": n.related_id,
                "created_at": n.created_at.isoformat() if n.created_at else None,
            }
            for n in rows
        ],
    }


@endpoints.patch("/notifications/{notif_id}/read")
def mark_notification_read(
    notif_id: int,
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    n = db.query(Notification).filter(
        Notification.id == notif_id,
        Notification.recruiter_id == current_recruiter.id,
        Notification.recipient_role == "recruiter",
    ).first()
    if not n:
        raise HTTPException(status_code=404, detail="Notification not found")
    n.is_read = 1
    db.commit()
    return {"message": "Marked as read"}


@endpoints.patch("/notifications/read-all")
def mark_all_notifications_read(
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    db.query(Notification).filter(
        Notification.recruiter_id == current_recruiter.id,
        Notification.recipient_role == "recruiter",
        Notification.is_read == 0,
    ).update({"is_read": 1})
    db.commit()
    return {"message": "All notifications marked as read"}


# ---------------- ANALYTICS & REPORTS (REAL MYSQL AGGREGATES) ---------------- #


@endpoints.get("/analytics")
def get_recruitment_analytics(
    current_recruiter: Recruiter = Depends(get_current_recruiter),
    db: Session = Depends(get_db),
):
    rid = current_recruiter.id
    jobs = db.query(Job).filter(Job.recruiter_id == rid).order_by(Job.created_at.desc()).all()
    apps = (
        db.query(JobApplication, Job, Student)
        .join(Job, JobApplication.job_id == Job.id)
        .join(Student, JobApplication.student_id == Student.id)
        .filter(Job.recruiter_id == rid)
        .all()
    )
    shortlisted_rows = db.query(ShortlistedCandidate).filter(ShortlistedCandidate.recruiter_id == rid).all()
    interviews = db.query(Interview).filter(Interview.recruiter_id == rid).all()

    app_per_job_map = Counter()
    status_counter = Counter()
    for app_obj, job_obj, _ in apps:
        app_per_job_map[job_obj.id] += 1
        status_counter[app_obj.status or "Pending"] += 1

    applications_per_job = [
        {"job_id": j.id, "title": j.title, "applications": app_per_job_map.get(j.id, 0), "is_active": int(j.is_active if j.is_active is not None else 1)}
        for j in jobs
    ]

    # Monthly 6-month rollup
    now = datetime.utcnow()
    monthly = []
    for i in range(5, -1, -1):
        y = now.year
        m = now.month - i
        while m <= 0:
            m += 12
            y -= 1
        monthly.append({"ym": f"{y:04d}-{m:02d}", "label": datetime(y, m, 1).strftime("%b %Y"), "applications": 0, "shortlisted": 0, "rejected": 0, "selected": 0})
    m_map = {x["ym"]: x for x in monthly}
    for app_obj, _, _ in apps:
        if app_obj.applied_at:
            ym = app_obj.applied_at.strftime("%Y-%m")
            if ym in m_map:
                m_map[ym]["applications"] += 1
                st = app_obj.status or "Pending"
                if st in {"Shortlisted", "Interview", "Selected"}:
                    m_map[ym]["shortlisted"] += 1
                if st == "Rejected":
                    m_map[ym]["rejected"] += 1
                if st == "Selected":
                    m_map[ym]["selected"] += 1

    shortlisted_total = status_counter.get("Shortlisted", 0)
    rejected_total = status_counter.get("Rejected", 0)
    selected_total = status_counter.get("Selected", 0)
    total_apps = len(apps)
    hiring_success_rate = round((selected_total / total_apps) * 100, 1) if total_apps else 0.0

    # Most demanded skills from posted jobs + candidate pool
    skill_freq = Counter()
    for j in jobs:
        for sk in _parse_json_list(j.required_skills):
            skill_freq[sk] += 1
    top_skills = [{"skill": k, "count": v} for k, v in skill_freq.most_common(10)]

    return {
        "applications_per_job": applications_per_job,
        "monthly_statistics": monthly,
        "shortlisted_vs_rejected": {
            "shortlisted": shortlisted_total,
            "rejected": rejected_total,
            "pending": status_counter.get("Pending", 0) + status_counter.get("Reviewed", 0),
            "selected": selected_total,
        },
        "hiring_funnel": {
            "applied": total_apps,
            "shortlisted": shortlisted_total,
            "interviewed": len(interviews),
            "selected": selected_total,
            "success_rate_pct": hiring_success_rate,
        },
        "most_demanded_skills": top_skills,
    }


router = APIRouter(prefix="/recruiters", tags=["Recruiters"])
router.include_router(endpoints)

alias_router = APIRouter(prefix="/recruiter", tags=["Recruiters"])
alias_router.include_router(endpoints)
